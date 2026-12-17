from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path

urlpatterns = [
    path('admin/', admin.site.urls),

    # Admin Panel
    path('api/admin/', include('adminpanel.urls')),

    # Materials API
    path('api/materials/', include('materials.urls')),

    # Student Panel
    path('api/student/', include('studentpanel.urls')),

    # Accounts
    path('accounts/', include('accounts.urls')),
    # Person 5 - Extras
    path('api/extras/', include('extras.urls')),
]

if settings.DEBUG:
    urlpatterns += static(
        settings.MEDIA_URL,
        document_root=settings.MEDIA_ROOT
    )