from django.db import models
from django.conf import settings
from classes.models import Class

class AttendanceSession(models.Model):
    class_obj = models.ForeignKey(Class, on_delete=models.CASCADE)
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    started_at = models.DateTimeField(auto_now_add=True)
    ended_at = models.DateTimeField(null=True, blank=True)
    status = models.CharField(max_length=20, default='ACTIVE')

class AttendanceRecord(models.Model):
    session = models.ForeignKey(AttendanceSession, on_delete=models.CASCADE)
    student_reg = models.CharField(max_length=50)
    student_name = models.CharField(max_length=100)
    status = models.CharField(max_length=5)  # P,  A, OD, HOLD
