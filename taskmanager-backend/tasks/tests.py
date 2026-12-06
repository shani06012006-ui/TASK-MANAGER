from django.contrib.auth import get_user_model
from rest_framework import status
from rest_framework.test import APITestCase

from .models import Task

User = get_user_model()
PASSWORD = "StrongPass123!"


class TaskApiTests(APITestCase):
    def setUp(self):
        self.alice = User.objects.create_user(username="alice", password=PASSWORD)
        self.bob = User.objects.create_user(username="bob", password=PASSWORD)
        self.alice_task = Task.objects.create(owner=self.alice, title="Alice's task")

    def login_as(self, username):
        response = self.client.post(
            "/api/auth/token/",
            {"username": username, "password": PASSWORD},
            format="json",
        )
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {response.data['access']}")

    def test_requires_login(self):
        response = self.client.get("/api/tasks/")
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_user_sees_only_own_tasks(self):
        self.login_as("bob")
        response = self.client.get("/api/tasks/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 0)

    def test_user_cannot_read_another_users_task(self):
        self.login_as("bob")
        response = self.client.get(f"/api/tasks/{self.alice_task.id}/")
        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)

    def test_user_cannot_delete_another_users_task(self):
        self.login_as("bob")
        response = self.client.delete(f"/api/tasks/{self.alice_task.id}/")
        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)
        self.assertTrue(Task.objects.filter(id=self.alice_task.id).exists())

    def test_create_task_sets_owner(self):
        self.login_as("alice")
        response = self.client.post(
            "/api/tasks/",
            {"title": "New task", "description": "Details"},
            format="json",
        )
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(Task.objects.get(id=response.data["id"]).owner, self.alice)

    def test_toggle_status(self):
        self.login_as("alice")
        response = self.client.patch(
            f"/api/tasks/{self.alice_task.id}/",
            {"status": "completed"},
            format="json",
        )
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.alice_task.refresh_from_db()
        self.assertEqual(self.alice_task.status, "completed")

    def test_delete_own_task(self):
        self.login_as("alice")
        response = self.client.delete(f"/api/tasks/{self.alice_task.id}/")
        self.assertEqual(response.status_code, status.HTTP_204_NO_CONTENT)

    def test_register_creates_user(self):
        response = self.client.post(
            "/api/auth/register/",
            {"username": "carol", "email": "carol@example.com", "password": "AnotherPass123!"},
            format="json",
        )
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertTrue(User.objects.filter(username="carol").exists())