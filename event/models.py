from django.db import models
from django.contrib.auth.models import User
from django.core.validators import MinValueValidator,MaxValueValidator


class EventType(models.Model):
    owner = models.ForeignKey(User,on_delete=models.CASCADE)
    title = models.CharField(max_length=255)
    duration = models.TimeField(blank=True,null=True)
    gap = models.TimeField(blank=True,null=True)
    location = models.CharField(max_length=100,blank=True,null=True)
    description = models.TextField(blank=True,null=True)
    class Types(models.TextChoices):
        ONE_TO_ONE = 'one_to_one','one_to_one'
        GROUP = 'group','group'

    start = models.DateTimeField(blank=True,null=True)
    end = models.DateTimeField(blank=True,null=True)
    
    type = models.CharField(max_length=30,choices=Types.choices,default=Types.ONE_TO_ONE,blank=True)

    class VisibilityChoices(models.TextChoices):
        PUBLIC = 'public','Public'
        PRIVATE = 'private','Private'

    visibility = models.CharField(max_length=20,choices=VisibilityChoices.choices,
                                  default=VisibilityChoices.PUBLIC,blank=True,null=True)
    def __str__(self):
        return self.title
    

"""
class EventTypeWorkingHours(models.Model):
    event_type = models.ForeignKey(EventType,on_delete=models.CASCADE)
    day_of_week = models.IntegerField(validators=[MinValueValidator(0),MaxValueValidator(6)])
    start = models.TimeField()
    end = models.TimeField()
"""


class Rule(models.Model):
    #title = models.CharField(max_length=100,blank=True,null=True)
    event_type = models.ForeignKey(EventType,on_delete=models.CASCADE)
    day_of_week = models.IntegerField(validators=[MinValueValidator(0),MaxValueValidator(6)])
    start = models.TimeField()
    #end = models.TimeField()
    timezone = models.CharField(max_length=150)
    duration = models.TimeField(blank=True,null=True)

  


# --- 1-1 meetings ---
class Appointment(models.Model):
    event_type = models.ForeignKey(EventType,on_delete=models.SET_NULL,blank=True,null=True,related_name='appointments')
    title = models.CharField(max_length=250)
    manager = models.ForeignKey(User,on_delete=models.SET_NULL,blank=True,null=True,related_name='myevents')
    user = models.ForeignKey(User,on_delete=models.SET_NULL,blank=True,null=True)
    start = models.DateTimeField()
    end = models.DateTimeField()

    color = models.CharField(max_length=20, default='#3788d8', blank=True)

    class StatusChoices(models.TextChoices):
        PENDING ='pending', 'Pending'   # هنوز انجام نشده
        ONGOING = 'ongoing', 'Ongoing'   # در حال انجام
        COMPLETED = 'completed', 'Completed'  # انجام شده
        CANCELLED = 'cancelled', 'Cancelled'

    status = models.CharField(max_length=50,choices=StatusChoices.choices,
                              default=StatusChoices.PENDING,blank=True)
    
    class Prioritis(models.TextChoices):
        LOW = 'low','Low'
        MEDIUM = 'medium' , 'Medium'
        HIGH = 'high','High'

    priority = models.CharField(max_length=40,choices=Prioritis.choices,
                                blank=True,null=True)

    class Types(models.TextChoices):
        ONE_TO_ONE = 'one_to_one','one_to_one'
        GROUP = 'group','group'    

    type = models.CharField(max_length=30,choices=Types.choices,default=Types.ONE_TO_ONE,blank=True) 

    description = models.TextField(blank=True,null=True)


    created_at = models.DateTimeField(auto_now_add=True)

    
  

class EventTypeRangeTime(models.Model):
    event = models.ForeignKey(EventType,on_delete=models.CASCADE,related_name='timeranges')
    start = models.DateTimeField()
    end = models.DateTimeField()
    choice_count = models.IntegerField(default=1,blank=True)
    color = models.CharField(default='#3788d8',blank=True)

class  Voter(models.Model):
    time = models.ForeignKey(EventTypeRangeTime,on_delete=models.CASCADE,related_name='voters')
    user = models.ForeignKey(User,on_delete=models.CASCADE)
    created_at = models.DateTimeField(auto_now_add=True)



class Invitation(models.Model):
    receiver = models.ForeignKey(User,on_delete=models.CASCADE)
    event_type = models.ForeignKey(EventType,on_delete=models.CASCADE)
    seen = models.BooleanField(default=False,blank=True,null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    