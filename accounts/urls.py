
from django.urls import include,path
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from .apis import *
from .views import *
from rest_framework.routers import DefaultRouter


router = DefaultRouter()
router.register(r'users',UserViewSet,basename='users')
router.register(r'user-profs',UserProfViewSet,basename='user-profs')


urlpatterns = [
    path('',include(router.urls)),

    path('api/token/',TokenObtainPairView.as_view(),name='token_obtain_pair'),
    path('api/token/refresh',TokenRefreshView.as_view(),name='token_refresh'),

    

    path('user-role/',UserRoleAPIView.as_view(),name="user-role"),
    path('create-user/',UserAPIView.as_view(),name='create-user'),
]