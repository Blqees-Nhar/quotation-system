from rest_framework import serializers
from .models import CompanyProfile
from django.core.exceptions import ValidationError

class CompanyProfileSerializer(serializers.ModelSerializer):
    logo_url = serializers.SerializerMethodField()
    logo = serializers.ImageField(required=False, allow_null=True)  # تعديل مهم لحقل الصورة

    class Meta:
        model = CompanyProfile
        fields = '__all__'
        read_only_fields = ('user', 'created_at', 'updated_at', 'logo_url')
        extra_kwargs = {
            'commercial_id': {'required': False},
            'tax_id': {'required': False},
            'industry': {'default': 'OTHER'}
        }

    def get_logo_url(self, obj):
        request = self.context.get('request')
        if obj.logo and hasattr(obj.logo, 'url'):
            return request.build_absolute_uri(obj.logo.url) if request else obj.logo.url
        return None

    def validate(self, data):
        # تحقق من أن الحقول المطلوبة موجودة عند الإنشاء
        if self.instance is None:  # إذا كانت عملية إنشاء وليس تحديث
            required_fields = ['name', 'commercial_id', 'tax_id']
            for field in required_fields:
                if field not in data or not data[field]:
                    raise ValidationError({field: "This field is required when creating"})
        return data

    def update(self, instance, validated_data):
        # معالجة خاصة لتحديث الصورة
        logo = validated_data.pop('logo', None)
        if logo is not None:
            instance.logo = logo
        return super().update(instance, validated_data)