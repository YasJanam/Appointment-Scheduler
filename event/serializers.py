from rest_framework import serializers
from rest_framework.response import Response
from rest_framework import status
from rest_framework_simplejwt.authentication import JWTAuthentication
from django.contrib.auth.models import User
from .models import *
from accounts.serializers import UserSerializers
from django.shortcuts import get_object_or_404
from datetime import datetime
from django.db.models import Q


class EventTypeSerializer(serializers.ModelSerializer):
    owner = UserSerializers(read_only=True)
    duration = serializers.TimeField(format='%H:%M:%S')
    gap = serializers.TimeField(format='%H:%M:%S')
    class Meta:
        model = EventType
        fields = [
           'id','owner','title','duration','gap','location','type',
            'description','start','end','visibility',
        ]

    def create(self, validated_data):
        validated_data['owner'] = self.context['request'].user
        if 'type' in validated_data:
            try:
                validated_data['type'] = EventType.Types(validated_data.pop('type'))
            except :
                raise serializers.ValidationError('not found',status.HTTP_404_NOT_FOUND)
            
        if 'visibility' in validated_data:
            try:
                validated_data['visibility'] = EventType.VisibilityChoices(validated_data.pop('visibility'))
            except :
                raise serializers.ValidationError('not found',status.HTTP_404_NOT_FOUND)
        return super().create(validated_data)
    
    def update(self, instance, validated_data):
        if 'visibility' in validated_data:
            try:
                validated_data['visibility'] = EventType.VisibilityChoices(validated_data.pop('visibility'))
            except :
                raise serializers.ValidationError('not found',status.HTTP_404_NOT_FOUND)
            
        return super().update(instance, validated_data)
    


class RuleSerializer(serializers.ModelSerializer):
    event_type = EventTypeSerializer(read_only = True)
    event_type_id = serializers.IntegerField(write_only=True)

    #title = serializers.CharField(required=False)
    class Meta:
        model = Rule
        fields = ['id', 'event_type','day_of_week','start','duration','timezone','event_type_id',
                  ]

    def create(self, validated_data):
        if 'event_type_id' in validated_data:
            event_type = get_object_or_404(EventType,id=validated_data.pop('event_type_id'))
            validated_data['event_type'] = event_type

            if self.context['request'].user != event_type.owner:
                raise serializers.ValidationError('دسترسی ندارید')
            
        return super().create(validated_data)



class AppointmentSerializer(serializers.ModelSerializer):
    user = UserSerializers(read_only=True)  # required=False
    manager = UserSerializers(read_only=True)  # required=False
    event_type = EventTypeSerializer(read_only=True)

    user_id = serializers.IntegerField(write_only=True,required=False)
    manager_id = serializers.IntegerField(write_only=True,required=False)
    event_type_id = serializers.IntegerField(write_only=True,required=False)

    start = serializers.DateTimeField(input_formats=['iso-8601', '%Y-%m-%dT%H:%M:%S']) 
    end = serializers.DateTimeField(input_formats=['iso-8601', '%Y-%m-%dT%H:%M:%S']) 

    class Meta:
        model = Appointment
        fields = [
           'id','user','manager','start','end','status','priority','created_at', 
           'user_id','manager_id','title','color','type','event_type','event_type_id',
           'description',
        ]
        read_only_fields = ['created_at',]


    def create(self, validated_data):
        if 'user_id' in validated_data:
            validated_data['user'] = get_object_or_404(User,id=validated_data.pop('user_id'))
        if 'manager_id' in validated_data:
            validated_data['manager'] = get_object_or_404(User,id=validated_data.pop('manager_id'))

        #print(validated_data['start'])
        #validated_data['start'] = datetime.fromisoformat(validated_data.pop('start'))
        #validated_data['end'] = datetime.fromisoformat(validated_data.pop('end'))

        if 'event_type_id' in validated_data:
            validated_data['event_type'] = get_object_or_404(EventType,id=validated_data.pop('event_type_id'))
            
        start = validated_data.get('start')
        if not start:
            raise serializers.ValidationError("زمان شروع را وارد کنید")
        
        end = validated_data.get('end')
        if not end:
            raise serializers.ValidationError("زمان پایان را وارد کنید")
        
        if start and end and start >= end:
            raise serializers.ValidationError('Start time must be before end time')
        
        if 'event_type' in validated_data:
            if Appointment.objects.filter(
                event_type =  validated_data['event_type']
            ).filter(
                Q(start__gte = start,
                start__lt = end) |
                Q(end__gt=start ,
                end__lte = end) |
                Q(start__lte=start ,
                end__gte=end)
            ).exists():
                raise serializers.ValidationError('Time Conflict')
        
        return super().create(validated_data)



    def update(self, instance, validated_data):
        user_login = self.context['request'].user
        if (instance.manager != user_login) and (instance.user != user_login):
            raise serializers.ValidationError("فقط رویداد خودتان را میتوانید تغییر دهید")

        
        if 'status' in validated_data:
            try:
                if validated_data['status'] in ['cancelled','completed'] :
                    validated_data['color'] = "#AFAFAF"
                else:
                    colors = {
                    'high': '#ff4444',
                    'medium': '#ffaa44',
                    'low': '#44ff44'
                    }
                    #if instance.priority:
                    validated_data['color'] = colors.get(instance.priority, '#3788d8')
                    #else:
                    #    validated_data['color'] = '#3788d8'
                validated_data['status'] = Appointment.StatusChoices(validated_data['status'])

            except:
                raise serializers.ValidationError("status not found")

        if 'priority' in validated_data:
            try:
                if instance.status not in ['cancelled','completed'] and validated_data['status'] not in ['cancelled','completed']:
                    colors = {
                    'high': '#ff4444',
                    'medium': '#ffaa44',
                    'low': '#44ff44'
                    }
                    validated_data['color'] = colors.get(validated_data['priority'], '#3788d8')
                
                if validated_data['priority']:
                    validated_data['priority'] = Appointment.Prioritis(validated_data['priority'])
                else :
                    validated_data['priority'] = None
            except:
                raise serializers.ValidationError("priority not found")
             
        if 'start' in validated_data or 'end' in validated_data:
            if instance.manager and instance.user:
                raise serializers.ValidationError('قادر به تغییر رویدادهای بیش از یک نفره نیستید')
            if(instance.type == Appointment.Types.GROUP):
                raise serializers.ValidationError("رویداد های گروهی را نمیتوانید تغییر دهید")
            
        
        return super().update(instance, validated_data)
    
    def get_color(self,obj):
        priority = obj.priority or ''
        match priority:
            case Appointment.Prioritis.HIGH :
                return '#ff4444'
            case Appointment.Prioritis.MEDIUM :
                return '#ffaa44'
            case Appointment.Prioritis.LOW :
                return '#44ff44'
            case '':
                return '#3788d8'
            

    


class EventTypeRangeTimeSerializer(serializers.ModelSerializer):
    event = EventTypeSerializer(read_only=True)
    event_id = serializers.IntegerField(write_only=True)

    #startTime = serializers.TimeField(input_formats='%H:%M:%S')
    #endTime = serializers.TimeField(input_formats='%H:%M:%S')
    start = serializers.DateTimeField(input_formats=['iso-8601', '%Y-%m-%dT%H:%M:%S']) 
    end = serializers.DateTimeField(input_formats=['iso-8601', '%Y-%m-%dT%H:%M:%S']) 

    class Meta:
        model = EventTypeRangeTime
        fields = [
            'id','event','event_id','choice_count','start','end','color',
        ]

    def create(self, validated_data):
        try:
            validated_data['event'] = EventType.objects.get(
                id = validated_data.pop('event_id')
            )
        except:
            raise serializers.ValidationError('not found',status.HTTP_404_NOT_FOUND)

        
        start = validated_data.get('start')
        if not start:
            raise serializers.ValidationError("زمان شروع را وارد کنید")
        
        end = validated_data.get('end')
        if not end:
            raise serializers.ValidationError("زمان پایان را وارد کنید")
        
        if start and end and start >= end:
            raise serializers.ValidationError('Start time must be before end time')
        
        if self.context['request'].user != validated_data['event'].owner:
            raise serializers.ValidationError('تنها مدیر قادر به افزودن اسلات برای رویداد است!')

        return super().create(validated_data)
    
    
  


class VoterSerializer(serializers.ModelSerializer):
    time = EventTypeRangeTimeSerializer(read_only=True)
    user = UserSerializers(read_only = True)

    user_id = serializers.IntegerField(write_only=True)
    time_id = serializers.IntegerField(write_only=True)

    class Meta:
        model = Voter
        fields = [
            'id','time','user','created_at','user_id','time_id',
        ]

    def create(self, validated_data):
        if 'user_id' in validated_data:
            try:
                validated_data['user'] = User.objects.get(
                    id = validated_data.pop('user_id')
                )
            except:
                raise serializers.ValidationError('not found',status.HTTP_404_NOT_FOUND)
        
        if 'time_id' in validated_data:
            try:
                validated_data['time'] = EventTypeRangeTime.objects.get(
                    id = validated_data.pop('time_id')
                )
            except:
                raise serializers.ValidationError('not found',status.HTTP_404_NOT_FOUND)
            
        return super().create(validated_data)
    


class InvitationSerializer(serializers.ModelSerializer):
    event_type = EventTypeSerializer(read_only=True)
    event_type_id = serializers.IntegerField(write_only=True)

    receiver = UserSerializers(read_only=True)
    receiver_id = serializers.IntegerField(write_only=True)

    class Meta:
        model=Invitation
        fields = ['id','receiver','seen','created_at','event_type','event_type_id','receiver_id',]


    def create(self, validated_data):
        if 'event_type_id' in validated_data:
            validated_data['event_type'] = get_object_or_404(EventType,id=validated_data.pop('event_type_id'))
        if 'receiver_id' in validated_data:
            validated_data['receiver'] = get_object_or_404(User,id=validated_data.pop('receiver_id'))
        return super().create(validated_data)