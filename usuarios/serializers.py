from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):
    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        return token

    def validate(self, attrs):
        data = super().validate(attrs)

        # Aquí agregamos más datos del usuario al response
        data['id'] = self.user.id
        data['email'] = self.user.email
        data['nombre'] = self.user.nombre
        data['role'] = self.user.role

        return data

from rest_framework import serializers
from .models import Usuario  # o from usuarios.models si estás en otra app

class UsuarioSerializer(serializers.ModelSerializer):
    class Meta:
        model = Usuario
        fields = '__all__'  # O especifica los campos si lo prefieres
