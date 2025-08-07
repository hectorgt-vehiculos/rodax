from rest_framework import viewsets
from .models import Usuario
from .serializers import UsuarioSerializer, CustomTokenObtainPairSerializer
from .permissions import SoloAdmin

from rest_framework_simplejwt.views import TokenObtainPairView

# Vista para manejar el CRUD de usuarios
class UsuarioViewSet(viewsets.ModelViewSet):
    queryset = Usuario.objects.all()
    serializer_class = UsuarioSerializer
    permission_classes = [SoloAdmin]

# Vista personalizada para el login con JWT extendido
class CustomTokenObtainPairView(TokenObtainPairView):
    serializer_class = CustomTokenObtainPairSerializer
