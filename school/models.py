import uuid
from django.db import models
from django.conf import settings
from django.core.validators import MinValueValidator
from django.core.exceptions import ValidationError


# ==============================
# School
# ==============================

class School(models.Model):
    name = models.CharField(max_length=200)
    address = models.TextField()
    phone = models.CharField(max_length=20)
    email = models.EmailField()
    established_date = models.DateField()
    principal_name = models.CharField(max_length=100)

    def __str__(self):
        return self.name


# ==============================
# Academic Year
# ==============================

class AcademicYear(models.Model):
    school = models.ForeignKey(School, on_delete=models.CASCADE)
    name = models.CharField(max_length=50)
    start_date = models.DateField()
    end_date = models.DateField()
    is_current = models.BooleanField(default=False)

    class Meta:
        ordering = ['-start_date']

    def __str__(self):
        return f"{self.name} - {self.school.name}"


# ==============================
# Grade
# ==============================

class Grade(models.Model):

    GRADE_CHOICES = [
        ('KG1', 'روضة أولى'),
        ('KG2', 'روضة ثانية'),
        ('1', 'الصف الأول'),
        ('2', 'الصف الثاني'),
        ('3', 'الصف الثالث'),
        ('4', 'الصف الرابع'),
        ('5', 'الصف الخامس'),
        ('6', 'الصف السادس'),
        ('7', 'الصف السابع'),
        ('8', 'الصف الثامن'),
        ('9', 'الصف التاسع'),
        ('10', 'الصف العاشر'),
        ('11', 'الصف الحادي عشر'),
        ('12', 'الصف الثاني عشر'),
    ]

    school = models.ForeignKey(School, on_delete=models.CASCADE)
    name = models.CharField(max_length=50, choices=GRADE_CHOICES)
    description = models.TextField(blank=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=['school', 'name'],
                name='unique_grade_per_school'
            )
        ]

    def __str__(self):
        return self.get_name_display()


# ==============================
# Subject
# ==============================

class Subject(models.Model):
    school = models.ForeignKey(School, on_delete=models.CASCADE)
    name = models.CharField(max_length=100)
    code = models.CharField(max_length=20)
    description = models.TextField(blank=True)
    grades = models.ManyToManyField(Grade)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=['school', 'code'],
                name='unique_subject_code_per_school'
            )
        ]

    def __str__(self):
        return self.name


# ==============================
# Teacher
# ==============================

class Teacher(models.Model):

    GENDER_CHOICES = [
        ('M', 'ذكر'),
        ('F', 'أنثى'),
    ]

    school = models.ForeignKey(School, on_delete=models.CASCADE)
    user = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)

    gender = models.CharField(max_length=1, choices=GENDER_CHOICES)
    date_of_birth = models.DateField()
    phone = models.CharField(max_length=20)
    address = models.TextField()
    hire_date = models.DateField()

    subjects = models.ManyToManyField(Subject, related_name='teachers')

    photo = models.ImageField(upload_to='teachers/', blank=True, null=True)
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return self.user.get_full_name() or self.user.username


# ==============================
# Classroom
# ==============================

class ClassRoom(models.Model):
    school = models.ForeignKey(School, on_delete=models.CASCADE)
    name = models.CharField(max_length=100)

    grade = models.ForeignKey(Grade, on_delete=models.CASCADE)
    academic_year = models.ForeignKey(AcademicYear, on_delete=models.CASCADE)

    room_number = models.CharField(max_length=20)
    capacity = models.PositiveIntegerField()

    class_teacher = models.ForeignKey(
        Teacher,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='managed_classes'
    )

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=['school', 'name', 'academic_year'],
                name='unique_class_per_year_per_school'
            )
        ]

    def __str__(self):
        return f"{self.name} - {self.grade}"


# ==============================
# Student
# ==============================

class Student(models.Model):

    GENDER_CHOICES = [
        ('M', 'ذكر'),
        ('F', 'أنثى'),
    ]

    school = models.ForeignKey(School, on_delete=models.CASCADE)

    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        null=True,
        blank=True
    )

    student_id = models.UUIDField(
        default=uuid.uuid4,
        editable=False,
        unique=True
    )

    first_name = models.CharField(max_length=50)
    last_name = models.CharField(max_length=50)

    gender = models.CharField(max_length=1, choices=GENDER_CHOICES)
    date_of_birth = models.DateField()

    classroom = models.ForeignKey(
        ClassRoom,
        on_delete=models.SET_NULL,
        null=True,
        related_name='students'
    )

    admission_date = models.DateField()

    parent_name = models.CharField(max_length=100)
    parent_phone = models.CharField(max_length=20)
    parent_email = models.EmailField(blank=True)

    address = models.TextField()
    photo = models.ImageField(upload_to='students/', blank=True, null=True)

    is_active = models.BooleanField(default=True)

    class Meta:
        indexes = [
            models.Index(fields=['student_id']),
            models.Index(fields=['last_name']),
        ]

    def __str__(self):
        return f"{self.first_name} {self.last_name}"

    def get_full_name(self):
        return f"{self.first_name} {self.last_name}"


# ==============================
# Teacher Assignment
# ==============================

class TeacherSubjectClass(models.Model):
    teacher = models.ForeignKey(Teacher, on_delete=models.CASCADE)
    subject = models.ForeignKey(Subject, on_delete=models.CASCADE)
    classroom = models.ForeignKey(ClassRoom, on_delete=models.CASCADE)
    academic_year = models.ForeignKey(AcademicYear, on_delete=models.CASCADE)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=['teacher', 'subject', 'classroom', 'academic_year'],
                name='unique_teacher_assignment'
            )
        ]

    def __str__(self):
        return f"{self.teacher} - {self.subject}"


# ==============================
# Attendance
# ==============================

class Attendance(models.Model):

    STATUS_CHOICES = [
        ('P', 'حاضر'),
        ('A', 'غائب'),
        ('L', 'متأخر'),
        ('E', 'غياب بعذر'),
    ]

    student = models.ForeignKey(Student, on_delete=models.CASCADE, db_index=True)
    subject = models.ForeignKey(Subject, on_delete=models.CASCADE)

    date = models.DateField()
    status = models.CharField(max_length=1, choices=STATUS_CHOICES)

    notes = models.TextField(blank=True)
    recorded_by = models.ForeignKey(Teacher, on_delete=models.SET_NULL, null=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=['student', 'subject', 'date'],
                name='unique_attendance_record'
            )
        ]

    def __str__(self):
        return f"{self.student} - {self.date}"


# ==============================
# Exams
# ==============================

class Exam(models.Model):

    EXAM_TYPES = [
        ('midterm', 'نصف الفصل'),
        ('final', 'نهائي'),
        ('quiz', 'كويز'),
        ('project', 'مشروع'),
    ]

    subject = models.ForeignKey(Subject, on_delete=models.CASCADE)
    classroom = models.ForeignKey(ClassRoom, on_delete=models.CASCADE)

    name = models.CharField(max_length=100)
    exam_type = models.CharField(max_length=20, choices=EXAM_TYPES)

    exam_date = models.DateField()
    total_marks = models.PositiveIntegerField()
    duration_minutes = models.PositiveIntegerField()

    def __str__(self):
        return self.name


class ExamResult(models.Model):
    exam = models.ForeignKey(Exam, on_delete=models.CASCADE)
    student = models.ForeignKey(Student, on_delete=models.CASCADE)

    marks_obtained = models.DecimalField(
        max_digits=5,
        decimal_places=2,
        validators=[MinValueValidator(0)]
    )

    grade = models.CharField(max_length=5, blank=True)
    remarks = models.TextField(blank=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=['exam', 'student'],
                name='unique_exam_result'
            )
        ]

    def clean(self):
        if self.marks_obtained > self.exam.total_marks:
            raise ValidationError("Marks cannot exceed total marks")

    def calculate_percentage(self):
        return (self.marks_obtained / self.exam.total_marks) * 100

    def save(self, *args, **kwargs):

        percentage = self.calculate_percentage()

        if percentage >= 90:
            self.grade = 'A+'
        elif percentage >= 85:
            self.grade = 'A'
        elif percentage >= 80:
            self.grade = 'B+'
        elif percentage >= 75:
            self.grade = 'B'
        elif percentage >= 70:
            self.grade = 'C+'
        elif percentage >= 65:
            self.grade = 'C'
        elif percentage >= 60:
            self.grade = 'D'
        else:
            self.grade = 'F'

        super().save(*args, **kwargs)