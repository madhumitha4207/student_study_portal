from rest_framework import serializers
from .models import StudyMaterial

MAX_FILE_SIZE = 10 * 1024 * 1024  # 10 MB


class StudyMaterialSerializer(serializers.ModelSerializer):
    uploaded_by_username = serializers.CharField(
        source="uploaded_by.username", read_only=True
    )
    subject_name = serializers.CharField(source="subject.name", read_only=True)

    class Meta:
        model = StudyMaterial
        fields = [
            "id",
            "subject",
            "subject_name",
            "title",
            "description",
            "pdf_file",
            "uploaded_by",
            "uploaded_by_username",
            "uploaded_at",
        ]
        read_only_fields = ["uploaded_by", "uploaded_at"]

    def validate_pdf_file(self, value):
        if value:
            if not value.name.lower().endswith(".pdf"):
                raise serializers.ValidationError("Only PDF files are allowed.")
            if value.size > MAX_FILE_SIZE:
                raise serializers.ValidationError("PDF file size must be 10 MB or less.")
        return value