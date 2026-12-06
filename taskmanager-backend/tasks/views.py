from rest_framework import generics, permissions, viewsets

from .models import Task
from .serializers import RegisterSerializer, TaskSerializer, UserSerializer


class TaskViewSet(viewsets.ModelViewSet):
    """Provides list, create, retrieve, update, partial update, and delete for tasks."""

    serializer_class = TaskSerializer

    def get_queryset(self):
        # Only return tasks that belong to the logged-in user
        return Task.objects.filter(owner=self.request.user)

    def perform_create(self, serializer):
        # Set the owner automatically. The client never chooses it.
        serializer.save(owner=self.request.user)


class RegisterView(generics.CreateAPIView):
    serializer_class = RegisterSerializer
    permission_classes = [permissions.AllowAny]


class CurrentUserView(generics.RetrieveAPIView):
    serializer_class = UserSerializer

    def get_object(self):
        return self.request.user