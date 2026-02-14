from django.contrib import admin
from .models import (
    School,
    AcademicYear,
    Grade,
    ClassRoom,
    Subject,
    Teacher,
    Student,
    TeacherSubjectClass,
    Attendance,
    Exam,
    ExamResult,
)


@admin.register(School)
class SchoolAdmin(admin.ModelAdmin):
    list_display = ['name', 'phone', 'email', 'principal_name', 'established_date']
    search_fields = ['name', 'phone', 'email']
    list_filter = ['established_date']


@admin.register(AcademicYear)
class AcademicYearAdmin(admin.ModelAdmin):
    list_display = ['name', 'school', 'start_date', 'end_date', 'is_current']
    list_filter = ['school', 'is_current', 'start_date']
    search_fields = ['name']
    list_editable = ['is_current']


@admin.register(Grade)
class GradeAdmin(admin.ModelAdmin):
    list_display = ['name', 'school', 'description']
    list_filter = ['school', 'name']
    search_fields = ['name', 'description']


@admin.register(Subject)
class SubjectAdmin(admin.ModelAdmin):
    list_display = ['name', 'code', 'school']
    list_filter = ['school']
    search_fields = ['name', 'code']
    filter_horizontal = ['grades']


@admin.register(ClassRoom)
class ClassRoomAdmin(admin.ModelAdmin):
    list_display = ['name', 'grade', 'school', 'academic_year', 'room_number', 'capacity', 'class_teacher']
    list_filter = ['school', 'grade', 'academic_year']
    search_fields = ['name', 'room_number']
    autocomplete_fields = ['class_teacher']


@admin.register(Teacher)
class TeacherAdmin(admin.ModelAdmin):
    list_display = ['get_full_name', 'school', 'phone', 'hire_date', 'is_active']
    list_filter = ['school', 'is_active', 'gender', 'hire_date']
    search_fields = ['user__first_name', 'user__last_name', 'phone']
    filter_horizontal = ['subjects']
    list_editable = ['is_active']
    
    def get_full_name(self, obj):
        return obj.get_full_name()
    get_full_name.short_description = 'الاسم الكامل'


@admin.register(Student)
class StudentAdmin(admin.ModelAdmin):
    list_display = ['student_id', 'get_full_name', 'school', 'classroom', 'parent_phone', 'is_active']
    list_filter = ['school', 'classroom', 'is_active', 'gender', 'admission_date']
    search_fields = ['student_id', 'first_name', 'last_name', 'parent_name', 'parent_phone']
    readonly_fields = ['student_id']
    list_editable = ['is_active']
    
    def get_full_name(self, obj):
        return obj.get_full_name()
    get_full_name.short_description = 'الاسم الكامل'


@admin.register(TeacherSubjectClass)
class TeacherSubjectClassAdmin(admin.ModelAdmin):
    list_display = ['teacher', 'subject', 'classroom', 'academic_year']
    list_filter = ['academic_year', 'subject']
    search_fields = ['teacher__user__first_name', 'teacher__user__last_name', 'subject__name']
    autocomplete_fields = ['teacher']


@admin.register(Attendance)
class AttendanceAdmin(admin.ModelAdmin):
    list_display = ['student', 'date', 'status', 'subject', 'recorded_by']
    list_filter = ['status', 'date', 'subject']
    search_fields = ['student__first_name', 'student__last_name', 'student__student_id']
    date_hierarchy = 'date'


@admin.register(Exam)
class ExamAdmin(admin.ModelAdmin):
    list_display = ['name', 'subject', 'classroom', 'exam_type', 'exam_date', 'total_marks']
    list_filter = ['exam_type', 'subject', 'classroom', 'exam_date']
    search_fields = ['name', 'subject__name']
    date_hierarchy = 'exam_date'


@admin.register(ExamResult)
class ExamResultAdmin(admin.ModelAdmin):
    list_display = ['student', 'exam', 'marks_obtained', 'grade', 'get_percentage']
    list_filter = ['exam', 'grade']
    search_fields = ['student__first_name', 'student__last_name', 'exam__name']
    readonly_fields = ['grade']
    
    def get_percentage(self, obj):
        return f"{obj.calculate_percentage():.2f}%"
    get_percentage.short_description = 'النسبة المئوية'

