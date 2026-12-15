
from django.contrib import admin
from .models import Bookmark, MaterialRequest, Notification, Feedback

admin.site.register(Bookmark)
admin.site.register(MaterialRequest)
admin.site.register(Notification)
admin.site.register(Feedback)

