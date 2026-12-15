from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

from rest_framework.authtoken.views import obtain_auth_token


urlpatterns = [

    # Django Admin
    path('admin/', admin.site.urls),

    # Authentication Token
    path('api-token-auth/', obtain_auth_token),

    # Admin Panel
    path('api/admin/', include('adminpanel.urls')),

    # Study Materials
    path('api/materials/', include('materials.urls')),

    # Student Panel
    path('api/student/', include('studentpanel.urls')),

    # Accounts
    path('accounts/', include('accounts.urls')),

]


if settings.DEBUG:
    urlpatterns += static(
        settings.MEDIA_URL,
        document_root=settings.MEDIA_ROOT
    )