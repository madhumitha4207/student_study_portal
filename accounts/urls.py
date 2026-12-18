from django.urls import path
from . import views

urlpatterns = [
    # HTML authentication pages
    path('register/', views.register_view, name='register'),
    path('login/', views.login_view, name='login'),
    path('logout/', views.logout_view, name='logout'),
    path('profile/', views.profile_view, name='profile'),

    # React API authentication endpoints
    path('api/register/', views.api_register, name='api_register'),
    path('api/login/', views.api_login, name='api_login'),
    path('api/profile/', views.api_profile, name='api_profile'),
    path('api/logout/', views.api_logout, name='api_logout'),
]