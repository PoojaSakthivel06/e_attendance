from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    ROLE_CHOICES = (
        ('mentor', 'Mentor'),
        ('course_staff', 'Course Staff'),
    )

    role = models.CharField(max_length=20, choices=ROLE_CHOICES)

    college = models.CharField(max_length=255)
    department = models.CharField(max_length=255)
    section = models.CharField(max_length=50)
    semester = models.IntegerField()

    def __str__(self):
        return f"{self.username} - {self.role}"
