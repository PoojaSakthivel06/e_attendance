from rest_framework import serializers
from django.contrib.auth import get_user_model

User = get_user_model()


class RegisterSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = [
            "username",
            "email",
            "password",
            "role",
            "college",
            "department",
            "section",
            "semester",
        ]
        extra_kwargs = {
            "password": {"write_only": True}
        }

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data.get("username"),
            email=validated_data.get("email"),
            password=validated_data.get("password"),
            role=validated_data.get("role"),
            college=validated_data.get("college"),
            department=validated_data.get("department"),
            section=validated_data.get("section"),
            semester=validated_data.get("semester"),
        )
        return user