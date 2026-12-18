
from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path

urlpatterns = [
    path('admin/', admin.site.urls),

    # Materials
    path('api/materials/', include('materials.urls')),

    # Student Panel
    path('api/student/', include('studentpanel.urls')),

    # Person 1 - HTML Authentication
    path('accounts/', include('accounts.urls')),

    # React Authentication API
    path('api/accounts/', include('accounts.urls')),
]

if settings.DEBUG:
    urlpatterns += static(
        settings.MEDIA_URL,
        document_root=settings.MEDIA_ROOT
    )
