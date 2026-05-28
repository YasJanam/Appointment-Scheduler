from django.contrib import admin
from .models import *



@admin.register(UserProf)
class UserProfAdmin(admin.ModelAdmin):
    list_display = (
        'user','timezone',
    )