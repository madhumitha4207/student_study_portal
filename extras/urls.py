
from django.urls import path, include
from rest_framework.routers import DefaultRouter

from .views import (
    BookmarkViewSet,
    MaterialRequestViewSet,
    NotificationViewSet,
    FeedbackViewSet
)

router = DefaultRouter()

router.register('bookmarks', BookmarkViewSet, basename='bookmark')
router.register('requests', MaterialRequestViewSet, basename='material-request')
router.register('notifications', NotificationViewSet, basename='notification')
router.register('feedback', FeedbackViewSet, basename='feedback')

urlpatterns = [
    path('', include(router.urls)),
]
