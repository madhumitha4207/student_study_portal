
from django.apps import apps
from django.http import FileResponse
from django.shortcuts import get_object_or_404

from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

from .serializers import (
    get_study_material_model,
    get_study_material_serializer
)


# Get Subject model through StudyMaterial's foreign key
def get_subject_model():
    material_model = get_study_material_model()

    if material_model is None:
        return None

    try:
        subject_field = material_model._meta.get_field('subject')

        if subject_field.is_relation:
            return subject_field.remote_field.model

    except Exception:
        return None

    return None


# 1. STUDENT DASHBOARD
@api_view(['GET'])
@permission_classes([AllowAny])
def student_dashboard(request):

    material_model = get_study_material_model()
    subject_model = get_subject_model()

    total_materials = 0
    total_subjects = 0

    if material_model:
        total_materials = material_model.objects.count()

    if subject_model:
        total_subjects = subject_model.objects.count()

    return Response({
        'status': 'success',
        'message': 'Welcome to Student Dashboard',
        'dashboard': {
            'total_materials': total_materials,
            'total_subjects': total_subjects,
            'recent_materials': []
        }
    })


# 2. VIEW ALL STUDY MATERIALS
@api_view(['GET'])
@permission_classes([AllowAny])
def material_list(request):

    material_model = get_study_material_model()
    serializer_class = get_study_material_serializer()

    if material_model is None:
        return Response({
            'status': 'pending',
            'message': 'StudyMaterial model is not available locally yet.'
        }, status=503)

    materials = material_model.objects.all().order_by('-id')

    serializer = serializer_class(materials, many=True)

    return Response({
        'status': 'success',
        'total': materials.count(),
        'materials': serializer.data
    })


# 3. VIEW INDIVIDUAL MATERIAL DETAILS
@api_view(['GET'])
@permission_classes([AllowAny])
def material_details(request, pk):

    material_model = get_study_material_model()
    serializer_class = get_study_material_serializer()

    if material_model is None:
        return Response({
            'status': 'pending',
            'message': 'StudyMaterial model is not available locally yet.'
        }, status=503)

    material = get_object_or_404(
        material_model,
        pk=pk
    )

    serializer = serializer_class(material)

    return Response({
        'status': 'success',
        'material': serializer.data
    })


# 4. SEARCH STUDY MATERIALS
@api_view(['GET'])
@permission_classes([AllowAny])
def search_materials(request):

    material_model = get_study_material_model()
    serializer_class = get_study_material_serializer()

    if material_model is None:
        return Response({
            'status': 'pending',
            'message': 'StudyMaterial model is not available locally yet.'
        }, status=503)

    query = request.GET.get('q', '').strip()

    if not query:
        return Response({
            'status': 'error',
            'message': 'Please enter a search keyword using ?q='
        }, status=400)

    materials = material_model.objects.filter(
        title__icontains=query
    ) | material_model.objects.filter(
        description__icontains=query
    )

    materials = materials.distinct().order_by('-id')

    serializer = serializer_class(materials, many=True)

    return Response({
        'status': 'success',
        'search_query': query,
        'total_results': materials.count(),
        'results': serializer.data
    })


# 5. VIEW ALL SUBJECTS

# 5. VIEW ALL SUBJECTS
@api_view(['GET'])
@permission_classes([AllowAny])
def subject_list(request):

    subject_model = get_subject_model()

    if subject_model is None:
        return Response({
            'status': 'pending',
            'message': 'Subject model or relationship is not available yet.'
        }, status=503)

    # Find the semester field in the Subject model
    semester_field = None

    possible_fields = [
        'semester',
        'semester_number',
        'semester_name'
    ]

    for field_name in possible_fields:
        try:
            subject_model._meta.get_field(field_name)
            semester_field = field_name
            break
        except Exception:
            continue

    subjects = subject_model.objects.all()
    subject_data = []

    for subject in subjects:

        subject_info = {
            'id': subject.pk,
            'name': str(subject),
            'semester': None
        }

        if semester_field:
            field = subject_model._meta.get_field(semester_field)

            if field.is_relation:
                subject_info['semester'] = getattr(
                    subject, f'{semester_field}_id'
                )
            else:
                subject_info['semester'] = getattr(
                    subject, semester_field
                )

        subject_data.append(subject_info)

    return Response({
        'status': 'success',
        'total_subjects': len(subject_data),
        'subjects': subject_data
    })


# 6. VIEW AVAILABLE SEMESTERS
@api_view(['GET'])
@permission_classes([AllowAny])
def semester_list(request):

    subject_model = get_subject_model()

    if subject_model is None:
        return Response({
            'status': 'pending',
            'message': 'Subject model is not available yet.'
        }, status=503)

    semester_field = None

    possible_fields = [
        'semester',
        'semester_number',
        'semester_name'
    ]

    for field_name in possible_fields:
        try:
            subject_model._meta.get_field(field_name)
            semester_field = field_name
            break
        except Exception:
            continue

    if semester_field is None:
        return Response({
            'status': 'success',
            'message': 'Semester field has not been added to the Subject model.',
            'semesters': []
        })

    semesters = subject_model.objects.values_list(
        semester_field,
        flat=True
    ).distinct().order_by(semester_field)

    return Response({
        'status': 'success',
        'semesters': list(semesters)
    })


# 7. DOWNLOAD STUDY MATERIAL PDF
@api_view(['GET'])
@permission_classes([AllowAny])
def download_material(request, pk):

    material_model = get_study_material_model()

    if material_model is None:
        return Response({
            'status': 'pending',
            'message': 'StudyMaterial model is not available locally yet.'
        }, status=503)

    material = get_object_or_404(material_model, pk=pk)

    pdf = getattr(material, 'pdf_file', None)

    if not pdf:
        return Response({
            'status': 'error',
            'message': 'PDF file is not available.'
        }, status=404)

    try:
        print("PDF name:", pdf.name)
        print("PDF exists:", pdf.storage.exists(pdf.name))
        print("PDF path:", pdf.path)

        pdf.open('rb')

        return FileResponse(
            pdf,
            as_attachment=True,
            filename=pdf.name.split('/')[-1],
            content_type='application/pdf'
        )

    except Exception as e:
        print("DOWNLOAD ERROR:", repr(e))
        return Response({
            'status': 'error',
            'message': str(e)
        }, status=500)