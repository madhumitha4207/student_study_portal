from rest_framework import generics, permissions
from rest_framework.parsers import FormParser, MultiPartParser
from django.shortcuts import render, get_object_or_404

from .models import StudyMaterial
from .serializers import StudyMaterialSerializer


class IsAdminOrReadOnly(permissions.BasePermission):

    def has_permission(self, request, view):

        if request.method in permissions.SAFE_METHODS:
            return bool(request.user and request.user.is_authenticated)

        return bool(
            request.user
            and request.user.is_authenticated
            and (
                request.user.is_staff
                or getattr(request.user, "role", "") == "admin"
            )
        )


class StudyMaterialListCreateView(generics.ListCreateAPIView):

    serializer_class = StudyMaterialSerializer
    permission_classes = [permissions.AllowAny]
    parser_classes = [MultiPartParser, FormParser]

    def get_queryset(self):

        queryset = StudyMaterial.objects.select_related(
            "subject", "uploaded_by"
        ).all()

        subject_id = self.request.query_params.get("subject")

        if subject_id:
            queryset = queryset.filter(subject_id=subject_id)

        return queryset.order_by("-uploaded_at")

    def perform_create(self, serializer):

        user = self.request.user if self.request.user.is_authenticated else None
        serializer.save(uploaded_by=user)


class StudyMaterialDetailView(generics.RetrieveUpdateDestroyAPIView):

    queryset = StudyMaterial.objects.select_related(
        "subject", "uploaded_by"
    ).all()

    serializer_class = StudyMaterialSerializer
    permission_classes = [IsAdminOrReadOnly]
    parser_classes = [MultiPartParser, FormParser]


def material_list(request):

    materials = StudyMaterial.objects.all().order_by("-uploaded_at")

    return render(request, "materials/material_list.html", {
        "materials": materials
    })


def material_detail(request, id):

    material = get_object_or_404(StudyMaterial, id=id)

    return render(request, "materials/material_detail.html", {
        "material": material
    })