from django.urls import include , path
from rest_framework.routers import DefaultRouter
from .apis import *
from .views import *

router = DefaultRouter()
router.register(r'my-events',MyEventsViewSet,basename='my-events')
router.register(r'events',EventsViewSet,basename='events')

router.register(r'my-event-types',MyEventTypeViewSet,basename='my-event-types')
router.register(r'event-types',EventTypeViewSet,basename='event-types')

router.register(r'event/time-ranges',EventTypeRangeTimeViewSet,basename='event-time-ranges')

router.register(r'voters',VoterViewSet,basename='voters')

#router.register(r'working-hours',WorkingHoursViewSet,basename='working-hours')
router.register(r'rules',RuleViewSet,basename='rules')
router.register(r'invitations',InvitationViewSet,basename='invitations')


urlpatterns = [
    path('',include(router.urls)),

 ]