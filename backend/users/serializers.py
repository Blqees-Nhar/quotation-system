from rest_framework import serializers
from django.contrib.auth import authenticate
from .models import User

class LoginSerializer(serializers.Serializer):
    username = serializers.CharField()
    password = serializers.CharField()

    def validate(self, data):
        user = authenticate(**data)
        if user and user.is_admin():
            return user
        raise serializers.ValidationError("المعلومات غير صحيحة أو ليس لديك صلاحية الدخول")