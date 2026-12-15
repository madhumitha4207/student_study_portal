
from django.db import models
from django.contrib.auth.models import User
from materials.models import StudyMaterial
from adminpanel.models import Subject
from django.core.validators import MinValueValidator, MaxValueValidator


# 1. Bookmarks
class Bookmark(models.Model):
    student = models.ForeignKey(
        User, on_delete=models.CASCADE,
        related_name='bookmarks'
    )
    material = models.ForeignKey(
        StudyMaterial, on_delete=models.CASCADE,
        related_name='bookmarks'
    )
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=['student', 'material'],
                name='unique_student_material_bookmark'
            )
        ]

    def __str__(self):
        return self.student.username + " - " + self.material.title


# 2. Material Requests
class MaterialRequest(models.Model):
    STATUS_CHOICES = [
        ('Pending', 'Pending'),
        ('Approved', 'Approved'),
        ('Rejected', 'Rejected'),
    ]

    student = models.ForeignKey(
        User, on_delete=models.CASCADE,
        related_name='material_requests'
    )
    subject = models.ForeignKey(
        Subject, on_delete=models.CASCADE,
        related_name='material_requests'
    )
    description = models.TextField()
    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='Pending'
    )
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.student.username + " - " + self.subject.name


# 3. Notifications
class Notification(models.Model):
    student = models.ForeignKey(
        User, on_delete=models.CASCADE,
        related_name='notifications'
    )
    message = models.TextField()
    is_read = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.student.username + " - Notification"


# 4. Feedback and Ratings
class Feedback(models.Model):
    student = models.ForeignKey(
        User, on_delete=models.CASCADE,
        related_name='feedbacks'
    )
    material = models.ForeignKey(
        StudyMaterial, on_delete=models.CASCADE,
        related_name='feedbacks'
    )
    rating = models.PositiveSmallIntegerField(
        validators=[MinValueValidator(1), MaxValueValidator(5)]
    )
    comment = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.student.username + " - " + str(self.rating) + "/5"
