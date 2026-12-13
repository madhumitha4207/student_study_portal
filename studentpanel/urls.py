
from django.urls import path
from . import views

urlpatterns = [

    # Dashboard
    path(
        'dashboard/',
        views.student_dashboard,
        name='student_dashboard'
    ),

    # Study materials
    path(
        'materials/',
        views.material_list,
        name='material_list'
    ),

    # Individual material details
    path(
        'materials/<int:pk>/',
        views.material_details,
        name='material_details'
    ),

    # Search materials
    path(
        'search/',
        views.search_materials,
        name='search_materials'
    ),

    # Subjects
    path(
        'subjects/',
        views.subject_list,
        name='subject_list'
    ),

    # Semesters
    path(
        'semesters/',
        views.semester_list,
        name='semester_list'
    ),

    # PDF download
    path(
        'download/<int:pk>/',
        views.download_material,
        name='download_material'
    ),

]
