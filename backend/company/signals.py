from django.db.models.signals import post_save
from django.dispatch import receiver
from django.conf import settings
from .models import CompanyProfile

@receiver(post_save, sender=settings.AUTH_USER_MODEL)
def create_company_profile(sender, instance, created, **kwargs):
    if created and instance.is_admin:
        CompanyProfile.objects.create(user=instance)