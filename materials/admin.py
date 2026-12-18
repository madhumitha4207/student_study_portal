from django.contrib import admin

# Register your models here.
from django.contrib import admin
from .models import StudyMaterial

@admin.register(StudyMaterial)
class StudyMaterialAdmin(admin.ModelAdmin):
    list_display = ('id', 'title', 'subject', 'uploaded_by', 'uploaded_at')
    search_fields = ('title', 'description')
    list_filter = ('subject', 'uploaded_at')