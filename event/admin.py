from django.contrib import admin
from .models import *


@admin.register(Appointment)
class AppointmentAdmin(admin.ModelAdmin):
    list_display = (
        'user','manager','start','end','status','priority','created_at', 'title','color','type','event_type'
    )



@admin.register(EventType)
class EventTypeAdmin(admin.ModelAdmin):
    list_display = (
        'owner','title','duration','gap','location','type','description','start','end','visibility',
    )

"""
@admin.register(EventTypeWorkingHours)
class EventTypeWorkingHoursAdmin(admin.ModelAdmin):
    list_display = (
        'event_type','day_of_week','start','end',
    )"""

@admin.register(Rule)
class RuleAdmin(admin.ModelAdmin):
    list_display = (
        'event_type','day_of_week','start','duration','timezone',
    )


@admin.register(EventTypeRangeTime)
class EventTypeRangeTimeAdmin(admin.ModelAdmin):
    list_display = (
        'event','start','end','choice_count','color',
    )


@admin.register(Voter)
class VoterAdmin(admin.ModelAdmin):
    list_display = (
        'time','user','created_at',
    )


@admin.register(Invitation)
class InvitationAdmin(admin.ModelAdmin):
    list_display = (
        'receiver','seen','created_at','event_type',
    )
