from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    ROLE_CHOICES = [
        ('ADMIN', 'مسؤول النظام'),
        ('MANAGER', 'مدير العروض'),
    ]
    role = models.CharField(max_length=10, choices=ROLE_CHOICES, default='MANAGER')
    
    def is_admin(self):
        return self.role == 'ADMIN'