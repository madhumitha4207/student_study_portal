from django.urls import path, include
from rest_framework.routers import DefaultRouter

from .views import (
    DepartmentViewSet,
    SubjectViewSet,
    StudentViewSet
)

router = DefaultRouter()

router.register(
    'departments',
    DepartmentViewSet,
    basename='department'
)

router.register(
    'subjects',
    SubjectViewSet,
    basename='subject'
)

router.register(
    'students',
    StudentViewSet,
    basename='student'
)

urlpatterns = [
    path('', include(router.urls)),
]