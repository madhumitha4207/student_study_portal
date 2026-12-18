from django.urls import path
from . import views

urlpatterns = [
    # React API endpoints
    path('register/', views.api_register, name='register'),
    path('login/', views.api_login, name='login'),
    path('logout/', views.api_logout, name='logout'),
    path('profile/', views.api_profile, name='profile'),
]