
from .models import Appointment
from .serializers import AppointmentSerializer

from django.http import StreamingHttpResponse, HttpResponse
from django.views.decorators.csrf import csrf_exempt
#from rest_framework_jwt.authentication import JSONWebTokenAuthentication
from django.contrib.auth.models import AnonymousUser
from django.views.decorators.http import require_http_methods

import json
import time
from django.db.models import Q


@csrf_exempt
@require_http_methods(["GET"]) 
def sse_1_1_appointments(request, filters=None):
    if not request.user.is_authenticated :
        return HttpResponse("Unauthorized", status=401)

    user_id = request.GET.get('user_id')
    if not user_id:
        return HttpResponse("user_id required", status=400)
    
    
    last_event_id = int(request.GET.get('lastEventId', 0))

    def event_stream():
        nonlocal last_event_id

        while True:

            if getattr(request, 'is_closed', False):
                break
            
            new_events = Appointment.objects.filter(
                Q(manager__id=user_id) | Q(user__id=user_id),
                type=Appointment.Types.ONE_TO_ONE,
                id__gt=last_event_id
            ).order_by('id')[:10]
            

            data = AppointmentSerializer(new_events,many=True)
            for event in data.data:
                yield f"event: update\ndata: {json.dumps(event)}\n\n"
                last_event_id = event['id']
            
            if not new_events:
                time.sleep(3) 

    response = StreamingHttpResponse(event_stream(), content_type='text/event-stream')
    response['Cache-Control'] = 'no-cache'
    response['X-Accel-Buffering'] = 'no'
    
    return response