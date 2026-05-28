from .serializers import *
from .models import *
from rest_framework.viewsets import ModelViewSet
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework_simplejwt.authentication import JWTAuthentication
from rest_framework.decorators import action
from django.shortcuts import get_object_or_404
from django.db.models import Q
from datetime import datetime
from django.db import transaction




class MyEventsViewSet(ModelViewSet):
    queryset = Appointment.objects.all()
    permission_classes = [IsAuthenticated]
    authentication_classes = [JWTAuthentication]
    serializer_class = AppointmentSerializer

    def get_queryset(self):
        qs = Appointment.objects.filter(
            Q(user = self.request.user) | 
            Q(manager = self.request.user)
        )

        start = self.request.query_params.get('start')
        if start :
            #start_dt = datetime.fromisoformat(start.replace('Z', '+00:00'))
            qs = qs.filter(start__gte = start)

        end = self.request.query_params.get('end')
        if end :
            #end_dt = datetime.fromisoformat(end.replace('Z', '+00:00'))
            qs = qs.filter(start__lte = end)

        return qs
    

class EventsViewSet(ModelViewSet):
    queryset = Appointment.objects.all()
    permission_classes = [IsAuthenticated]
    authentication_classes = [JWTAuthentication]
    serializer_class = AppointmentSerializer

    def get_queryset(self):
        qs = Appointment.objects.all()

        user_id = self.request.query_params.get('user_id')
        if user_id:
            qs = qs.filter(
                Q(user__id = user_id) |
                Q(manager__id = user_id)
            )


        username = self.request.query_params.get('username')
        if username:
            qs = qs.filter(
                Q(user__username = username) |
                Q(manager__username = username)
            )


        start = self.request.query_params.get('start')
        if start :
            #start_dt = datetime.fromisoformat(start.replace('Z', '+00:00'))
            qs = qs.filter(start__gte = start)

        end = self.request.query_params.get('end')
        if end :
            #end_dt = datetime.fromisoformat(end.replace('Z', '+00:00'))
            qs = qs.filter(start__lte = end)

        return qs   
    


class MyEventTypeViewSet(ModelViewSet):
    queryset = EventType.objects.all()
    permission_classes = [IsAuthenticated]
    authentication_classes = [JWTAuthentication]
    serializer_class = EventTypeSerializer

    def get_queryset(self):
        qs = EventType.objects.filter(
            owner = self.request.user
        )

        type_of = self.request.query_params.get('type_of')
        if type_of:
            _type = EventType.Types(type_of)
            qs = qs.filter(type = _type)
           
        
        return qs   



    @action(detail=True,methods=['post'],url_path='set-time')
    def set_time(self,request,pk=None):
        try:
            with transaction.atomic():
                obj = self.get_object()
                user = request.user


                
                time_range = EventTypeRangeTime.objects.filter(
                    event=obj
                ).order_by('-choice_count').first()
                
                if not time_range:
                    return Response(
                        {'error': 'No time range found for this event'},
                        status=status.HTTP_404_NOT_FOUND
                    )
                
                
                voters = Voter.objects.filter(
                    time__event=obj  
                )   #.select_related('user')
                
                all_event_users = list(set([voter.user for voter in voters if voter.user!=user]))
                
                

                last_apps = Appointment.objects.filter(
                    event_type=obj,
                    status__in=[Appointment.StatusChoices.PENDING,Appointment.StatusChoices.CANCELLED]
                )
                last_apps.delete()
                #Appointment.save()
                
                #appointments = []
                
                #appointments.append(
                Appointment.objects.create(
                    event_type=obj, 
                    manager=user,
                    #user=user,
                    type=obj.type,
                    title=obj.title,
                    description=obj.description,
                    start=time_range.start,
                    end=time_range.end
                )

                #)
                
               
                for voter_user in all_event_users:
                    #appointments.append(
                        Appointment.objects.create(
                            event_type=obj,  
                            #manager=obj.owner, 
                            user=voter_user, 
                            type=obj.type,
                            title=obj.title,
                            description=obj.description,
                            start=time_range.start,
                            end=time_range.end
                        )
                       
                    #)
                obj.start = time_range.start
                obj.end = time_range.end
                obj.save()
                
                #Appointment.objects.bulk_create(appointments)
                
               
                serializer = EventTypeSerializer(obj)
                return Response(serializer.data, status=status.HTTP_200_OK)
                
        except Exception as e:
            return Response(
                {'error': str(e)},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )
        
        
    @action(detail=True,methods=['patch'],url_path='change-visibility')
    def change_visibility(self,request,pk=None):
        try:
           with transaction.atomic():
                obj = self.get_object()
                if obj.visibility == 'public':
                    obj.visibility = EventType.VisibilityChoices.PRIVATE
                else:
                    obj.visibility = EventType.VisibilityChoices.PUBLIC

                obj.save()

                return Response(status=status.HTTP_200_OK)
                
        except Exception as e:
            return Response(
                {'error': str(e)},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )





class EventTypeViewSet(ModelViewSet):
    queryset = EventType.objects.all()
    permission_classes = [IsAuthenticated]
    authentication_classes = [JWTAuthentication]
    serializer_class = EventTypeSerializer

    def get_queryset(self):
        qs = EventType.objects.all()
        user_id = self.request.query_params.get('user_id')
        if user_id:
            qs = qs.filter(owner__id = user_id)

        type_of = self.request.query_params.get('type_of')
        if type_of:
            _type = EventType.Types(type_of)
            qs = qs.filter(type = _type)
        
        visibility = self.request.query_params.get('visibility')
        if visibility:
            _vis = EventType.VisibilityChoices(visibility)
            qs = qs.filter(visibility = _vis)
            
        return qs   



class EventTypeRangeTimeViewSet(ModelViewSet):
    queryset = EventTypeRangeTime.objects.all()
    permission_classes = [IsAuthenticated]
    authentication_classes = [JWTAuthentication]
    serializer_class = EventTypeRangeTimeSerializer

    def get_queryset(self):
        qs = EventTypeRangeTime.objects.all().order_by('-choice_count')

        event_type_id = self.request.query_params.get('event_type_id')
        if event_type_id:
            qs = qs.filter(event__id = event_type_id)

        start = self.request.query_params.get('start')
        if start :
            #start_dt = datetime.fromisoformat(start.replace('Z', '+00:00'))
            qs = qs.filter(start__gte = start)

        end = self.request.query_params.get('end')
        if end :
            #end_dt = datetime.fromisoformat(end.replace('Z', '+00:00'))
            qs = qs.filter(start__lte = end)

        """first = qs.first()
        first.color = 'red'
        first.save()"""
            
            
        return qs 
    

    @action(detail=True,methods=['post'],url_path='vote')
    def vote_time(self,request,pk=None):
        try:
            with transaction.atomic():
                obj = self.get_object()
                user = self.request.user
                users = Voter.objects.filter(
                    user = user,
                    time = obj
                )
                if users.exists():
                    return Response({"error":"شما قبلا این زمان را انتخاب کرده اید"},status=status.HTTP_404_NOT_FOUND)
             
                Voter.objects.create(user=user,time=obj)
                obj.choice_count += 1
                obj.save()
                data = EventTypeRangeTimeSerializer(obj)
                return Response(data.data,status=status.HTTP_200_OK)
                #return Response({"text":"شما قبلا این زمان را انتخاب کرده اید"},status.HTTP_200_OK)
        except Exception as e:
            return Response(
                {'error': str(e)},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )
    
    @action(detail=True,methods=['get'],url_path='has-voted')
    def has_vote_time(self,request,pk=None):
        try:
            with transaction.atomic():
                obj = self.get_object()
                user = self.request.user
                try:
                    voter = Voter.objects.get(user=user, time=obj)
                    serializer = VoterSerializer(voter)
                    return Response({'found':True,'data':serializer.data}, status=status.HTTP_200_OK)
                except Voter.DoesNotExist:
                    return Response({'found': False, 'data': None}, status=status.HTTP_200_OK)
                                    
        except Exception as e:
            return Response(
                {'error': str(e)},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )


    @action(detail=True,methods=['post'],url_path='revoke')
    def revoke(self,request,pk=None):
        try:
            with transaction.atomic():
                obj = self.get_object()
                user = self.request.user
                try:
                    voters = Voter.objects.filter(user=user, time=obj)
                    voters.delete()
                    obj.choice_count -= 1
                    obj.save()
                    serializer = EventTypeRangeTimeSerializer(obj)
                    return Response(serializer.data, status=status.HTTP_200_OK)
                except Voter.DoesNotExist:
                    return Response({'not found'}, status=status.HTTP_404_NOT_FOUND)
                                    
        except Exception as e:
            return Response(
                {'error': str(e)},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )

class VoterViewSet(ModelViewSet):
    queryset = Voter.objects.all()
    permission_classes = [IsAuthenticated]
    authentication_classes = [JWTAuthentication]
    serializer_class = VoterSerializer

    def get_queryset(self):
        qs = Voter.objects.all()

        time_id = self.request.query_params.get('time_id')
        if time_id:
            qs = qs.filter(time__id=time_id)

        return qs  
    



class RuleViewSet(ModelViewSet):
    queryset = Rule.objects.all()
    permission_classes = [IsAuthenticated]
    authentication_classes = [JWTAuthentication]
    serializer_class = RuleSerializer

    def get_queryset(self):
        qs = Rule.objects.all()

        event_type_id = self.request.query_params.get('event_type_id')
        if event_type_id:
            qs = qs.filter(event_type__id=event_type_id)

        return qs 
    

class InvitationViewSet(ModelViewSet):
    queryset = Invitation.objects.all()
    permission_classes = [IsAuthenticated]
    authentication_classes = [JWTAuthentication]
    serializer_class = InvitationSerializer

    def get_queryset(self):
        qs = Invitation.objects.all().order_by('-created_at')
        
        event_type_id = self.request.query_params.get('event_type_id')
        if event_type_id:
            qs = qs.filter(event_type__id=event_type_id)

        receiver_id = self.request.query_params.get('receiver_id')
        if receiver_id:
            qs = qs.filter(receiver__id=receiver_id)
        return qs
    
    @action(detail=False,methods=['get'],url_path='unseen-count')
    def unseen_count(self,request):
        try:
           unseens = Invitation.objects.filter(
               receiver = request.user,
               seen=False
           ).count()

           return Response({'count':unseens},status=status.HTTP_200_OK)
                
        except Exception as e:
            return Response(
                {'error': str(e)},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )
        
    @action(detail=False,methods=['patch'],url_path='seen')
    def seen(self,request):
        try:
           with transaction.atomic():
                invits = Invitation.objects.filter(
                    seen=False,
                    receiver=request.user
                    ).update(seen=True)
                
                """for i in invits:
                    i.seen=True
                    i.save()"""

                return Response(status=status.HTTP_200_OK)
                
        except Exception as e:
            return Response(
                {'error': str(e)},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )
        
    @action(detail=False,methods=['post'],url_path='invitate')
    def invitate(self,request):
        try:
            user_ids = request.data.get('user_ids',[])
            users = []
            for id in user_ids:
                user = get_object_or_404(User,id=id)
                users.append(user)

            event_type = get_object_or_404(EventType,id=int(request.data.get('event_type_id')))

            invitates = []
            for item in users:
                invitates.append(Invitation(
                    receiver=item,
                    event_type=event_type,
                    seen=False
                ))
            Invitation.objects.bulk_create(invitates)

            return Response(status=status.HTTP_200_OK)
                
        except Exception as e:
            return Response(
                {'error': str(e)},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )
        

    