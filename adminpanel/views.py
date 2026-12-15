from rest_framework import viewsets, permissions
from django.db.models import Q
from django.contrib.auth.models import User

from .models import Department, Subject
from .serializers import (
    DepartmentSerializer,
    SubjectSerializer,
    StudentSerializer
)


# Allow only staff members to access admin APIs
class IsStaffUser(permissions.BasePermission):

    def has_permission(self, request, view):
        return (
            request.user
            and request.user.is_authenticated
            and request.user.is_staff
        )


# Department API
class DepartmentViewSet(viewsets.ModelViewSet):

    queryset = Department.objects.all()
    serializer_class = DepartmentSerializer
    permission_classes = [IsStaffUser]


# Subject API
class SubjectViewSet(viewsets.ModelViewSet):

    serializer_class = SubjectSerializer
    permission_classes = [IsStaffUser]

    def get_queryset(self):

        queryset = Subject.objects.all()

        search = self.request.query_params.get('search')
        department = self.request.query_params.get('department')
        semester = self.request.query_params.get('semester')

        if search:
            queryset = queryset.filter(
                Q(name__icontains=search) |
                Q(code__icontains=search)
            )

        if department:
            queryset = queryset.filter(
                department_id=department
            )

        if semester:
            queryset = queryset.filter(
                semester=semester
            )

        return queryset


# Student API
class StudentViewSet(viewsets.ModelViewSet):

    serializer_class = StudentSerializer
    permission_classes = [IsStaffUser]

    def get_queryset(self):

        queryset = User.objects.filter(is_staff=False)

        search = self.request.query_params.get('search')

        if search:
            queryset = queryset.filter(
                Q(username__icontains=search) |
                Q(first_name__icontains=search) |
                Q(last_name__icontains=search) |
                Q(email__icontains=search)
            )

        return queryset