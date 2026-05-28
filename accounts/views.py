from django.shortcuts import render
from django.contrib.auth.models import User
from .serializers import *
from rest_framework.viewsets import ModelViewSet
from rest_framework.permissions import IsAuthenticated
from rest_framework_simplejwt.authentication import JWTAuthentication
from django.db.models import Q
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework import status


class UserViewSet(ModelViewSet):
    queryset = User.objects.all()
    permission_classes = [IsAuthenticated]
    authentication_classes = [JWTAuthentication]
    serializer_class = UserSerializers

    def get_queryset(self):
        qs = User.objects.all()

        search = self.request.query_params.get('search')
        if search:
            qs = qs.filter(
                Q(username__icontains=search) |
                Q(first_name__icontains = search) |
                Q(last_name__icontains = search)
            )
        return qs
    

    """@action(detail=False,methods=['post'],url_path='create')
    def create_user(self,request):
        try:
            user = User.objects.create_user(
                username = request.data.get('username'),
                password = request.data.get('password')
            )
            
            data = UserSerializers(user)
            return Response(data.data,status=status.HTTP_200_OK)
        
        except Exception as e:
           return Response(
                {'error': str(e)},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )"""
  

class UserProfViewSet(ModelViewSet):
    queryset = UserProf.objects.all()
    permission_classes = [IsAuthenticated]
    authentication_classes = [JWTAuthentication]
    serializer_class = UserProfSerializer

    @action(detail=False,methods=['patch'],url_path='change-timezone')
    def reset_timezone(self,request):
        try:
            obj = UserProf.objects.get(
                user = self.request.user
            )
            obj.timezone = self.request.data.get('timezone')
            obj.save()
            serializer = UserProfSerializer(obj)
            return Response(serializer.data, status=status.HTTP_200_OK)
                    
        except Exception as e:
            return Response(
                {'error': str(e)},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )

    