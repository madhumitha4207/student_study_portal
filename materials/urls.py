from django.urls import path
from . import views

urlpatterns = [
    # API URLs
    path(
        "",
        views.StudyMaterialListCreateView.as_view(),
        name="material-list-create"
    ),

    path(
        "<int:pk>/",
        views.StudyMaterialDetailView.as_view(),
        name="material-detail"
    ),

    # Web URLs
    path(
        "page/",
        views.material_list,
        name="material_list"
    ),

    path(
        "page/<int:id>/",
        views.material_detail,
        name="material_detail"
    ),
]