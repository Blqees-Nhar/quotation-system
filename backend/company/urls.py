from django.urls import path
from .views import CompanyProfileViewSet

urlpatterns = [
    path('profile/', CompanyProfileViewSet.as_view({
        'get': 'my_profile',
        'put': 'my_profile'
    })),
]