
from django.apps import apps
from rest_framework import serializers


def get_study_material_model():
    try:
        return apps.get_model(
            'materials',
            'StudyMaterial'
        )
    except LookupError:
        return None


def get_study_material_serializer():
    model = get_study_material_model()

    if model is None:
        return None

    meta_class = type(
        'Meta',
        (),
        {
            'model': model,
            'fields': '__all__'
        }
    )

    serializer_class = type(
        'StudyMaterialSerializer',
        (serializers.ModelSerializer,),
        {
            'Meta': meta_class
        }
    )

    return serializer_class
