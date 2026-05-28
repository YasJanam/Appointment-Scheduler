
from rest_framework.permissions import IsAuthenticated
from rest_framework_simplejwt.authentication import JWTAuthentication
from rest_framework.response import Response
from rest_framework import status
from rest_framework.views import APIView
from rest_framework.decorators import api_view
from .models import *
from .serializers import *
from django.utils import timezone
from rest_framework.exceptions import ValidationError

class UserRoleAPIView(APIView):
    permission_classes = [IsAuthenticated]
    authentication_classes = [JWTAuthentication]
    
    def get(self,request):
        user = request.user
        #groups = list(user.groups.values_list('name',flat=True))
        #role = groups[0] if groups else None
        prof = UserProf.objects.get(user=user)
        return Response({
            'id':user.id,
            'username':user.username,
            'timezone':prof.timezone
            #'role':role
        })
    

class UserAPIView(APIView):
    def post(self,request):
        try:
            user = User.objects.create_user(
                username = request.data.get('username'),
                password = request.data.get('password')
            )
            if request.data.get('first_name'):
                user.first_name = request.data.get('first_name')

            if request.data.get('last_name'):
                user.last_name = request.data.get('last_name')  

            if request.data.get('email'):
                user.email = request.data.get('email') 
                   
            user.save()
            data = UserSerializers(user)
            return Response(data.data,status=status.HTTP_200_OK)
        
        except Exception as e:
            return Response(
                {'error': f'Internal server error: {str(e)}'},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )
        

    