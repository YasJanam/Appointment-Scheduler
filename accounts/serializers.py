from django.contrib.auth.models import User
from rest_framework import serializers
from .models import *

class UserSerializers(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = [
            'id',
            'first_name','last_name','email',
            'username',
        ]


class UserProfSerializer(serializers.ModelSerializer):
    user = UserSerializers(read_only=True)
    class Meta:
        model = UserProf
        fields = ['id','timezone','user',]