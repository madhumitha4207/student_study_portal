from django.urls import path, include
from rest_framework.routers import DefaultRouter

from .views import DepartmentViewSet, SubjectViewSet, StudentViewSet

router = DefaultRouter()

router.register('departments', DepartmentViewSet)
router.register('subjects', SubjectViewSet)
router.register('students', StudentViewSet)

urlpatterns = [
path('', include(router.urls)),
]