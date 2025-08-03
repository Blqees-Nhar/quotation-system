from django.db import models
from django.conf import settings

class CompanyProfile(models.Model):
    INDUSTRY_CHOICES = [
        ('IT', 'Information Technology'),
        ('FINANCE', 'Finance'),
        ('MANUFACTURING', 'Manufacturing'),
        ('RETAIL', 'Retail'),
        ('OTHER', 'Other'),
    ]
    
    user = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    name = models.CharField(max_length=255)
    commercial_id = models.CharField(max_length=100, unique=True)
    tax_id = models.CharField(max_length=100, unique=True)
    phone = models.CharField(max_length=20)
    email = models.EmailField(blank=True)
    logo = models.ImageField(upload_to='company_logos/', null=True, blank=True)
    industry = models.CharField(max_length=50, choices=INDUSTRY_CHOICES)
    primary_color = models.CharField(max_length=7, default='#4a148c')
    secondary_color = models.CharField(max_length=7, default='#ff6f00')
    address = models.TextField(blank=True)
    website = models.URLField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name

    @property
    def logo_url(self):
        if self.logo and hasattr(self.logo, 'url'):
            return self.logo.url
        return None