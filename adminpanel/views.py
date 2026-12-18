from rest_framework import viewsets
from django.db.models import Q
from django.contrib.auth.models import User

from .models import Department, Subject
from .serializers import DepartmentSerializer, SubjectSerializer, StudentSerializer

class DepartmentViewSet(viewsets.ModelViewSet):
    queryset = Department.objects.all()
    serializer_class = DepartmentSerializer

class SubjectViewSet(viewsets.ModelViewSet):
    queryset = Subject.objects.all()
    serializer_class = SubjectSerializer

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
        queryset = queryset.filter(department_id=department)

    if semester:
        queryset = queryset.filter(semester=semester)

    return queryset

class StudentViewSet(viewsets.ModelViewSet):
    queryset = User.objects.filter(is_staff=False)
    serializer_class = StudentSerializer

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