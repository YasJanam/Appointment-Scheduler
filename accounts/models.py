from django.db import models
from django.contrib.auth.models import User


class UserProf(models.Model):
    user = models.ForeignKey(User,on_delete=models.CASCADE)
    timezone = models.CharField(max_length=100, default='Asia/Tehran')
    