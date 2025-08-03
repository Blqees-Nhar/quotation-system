from django.urls import path
from .views import AdminLoginView , VerifyTokenView

urlpatterns = [
    path('login/', AdminLoginView.as_view(), name='admin-login'),
     path('verify/', VerifyTokenView.as_view(), name='verify-token'),
]