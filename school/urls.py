from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register(r'schools', views.SchoolViewSet)
router.register(r'academic-years', views.AcademicYearViewSet)
router.register(r'grades', views.GradeViewSet)
router.register(r'subjects', views.SubjectViewSet)
router.register(r'teachers', views.TeacherViewSet)
router.register(r'classrooms', views.ClassRoomViewSet)
router.register(r'students', views.StudentViewSet)
router.register(r'teacher-assignments', views.TeacherSubjectClassViewSet)
router.register(r'attendance', views.AttendanceViewSet)
router.register(r'exams', views.ExamViewSet)
router.register(r'exam-results', views.ExamResultViewSet)

urlpatterns = [
    path('', include(router.urls)),
]



### 🎯 **API Endpoints Examples:**
"""
GET /api/schools/
GET /api/schools/{id}/statistics/
GET /api/students/
GET /api/students/{id}/attendance_report/?days=30
GET /api/students/{id}/exam_results/
GET /api/classrooms/{id}/students/
GET /api/classrooms/{id}/statistics/
GET /api/attendance/classroom_report/?classroom_id=1&date=2024-01-01
POST /api/attendance/bulk_create/
GET /api/exams/{id}/results/
GET /api/exams/{id}/top_performers/?limit=10
GET /api/exam-results/subject_analysis/?subject_id=1
POST /api/exam-results/bulk_create/
"""