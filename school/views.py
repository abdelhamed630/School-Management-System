from rest_framework import viewsets, status, filters
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django_filters.rest_framework import DjangoFilterBackend
from django.db.models import Count, Q, Avg, Sum
from django.utils import timezone
from django.shortcuts import get_object_or_404
from datetime import timedelta

from .models import (
    School, AcademicYear, Grade, Subject, Teacher, ClassRoom,
    Student, TeacherSubjectClass, Attendance, Exam, ExamResult
)
from .serializers import (
    SchoolSerializer, AcademicYearSerializer, GradeSerializer,
    SubjectSerializer, SubjectReadSerializer, TeacherSerializer,
    TeacherReadSerializer, ClassRoomSerializer, ClassRoomReadSerializer,
    StudentSerializer, StudentReadSerializer, TeacherSubjectClassSerializer,
    AttendanceSerializer, AttendanceReadSerializer, ExamSerializer,
    ExamResultSerializer
)


class SchoolViewSet(viewsets.ModelViewSet):
    """ViewSet for managing schools"""
    queryset = School.objects.all()
    serializer_class = SchoolSerializer
    permission_classes = [IsAuthenticated]
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['name', 'address', 'principal_name']
    ordering_fields = ['name', 'established_date']
    ordering = ['name']

    @action(detail=True, methods=['get'])
    def statistics(self, request, pk=None):
        """Get comprehensive statistics for a school"""
        school = self.get_object()
        
        # استخدام select_related و prefetch_related لتحسين الأداء
        stats = {
            'total_students': Student.objects.filter(
                school=school, 
                is_active=True
            ).count(),
            'total_teachers': Teacher.objects.filter(
                school=school, 
                is_active=True
            ).count(),
            'total_classrooms': ClassRoom.objects.filter(school=school).count(),
            'total_subjects': Subject.objects.filter(school=school).count(),
            'total_grades': Grade.objects.filter(school=school).count(),
        }
        return Response(stats, status=status.HTTP_200_OK)


class AcademicYearViewSet(viewsets.ModelViewSet):
    """ViewSet for managing academic years"""
    queryset = AcademicYear.objects.all()
    serializer_class = AcademicYearSerializer
    permission_classes = [IsAuthenticated]
    filter_backends = [DjangoFilterBackend, filters.OrderingFilter]
    filterset_fields = ['school', 'is_current']
    ordering_fields = ['start_date', 'end_date']
    ordering = ['-start_date']

    @action(detail=False, methods=['get'])
    def current(self, request):
        """Get current academic year"""
        school_id = request.query_params.get('school')
        
        if not school_id:
            return Response(
                {'error': 'School ID is required'}, 
                status=status.HTTP_400_BAD_REQUEST
            )
        
        try:
            current_year = AcademicYear.objects.get(
                school_id=school_id, 
                is_current=True
            )
            serializer = self.get_serializer(current_year)
            return Response(serializer.data, status=status.HTTP_200_OK)
            
        except AcademicYear.DoesNotExist:
            return Response(
                {'error': 'No current academic year found for this school'}, 
                status=status.HTTP_404_NOT_FOUND
            )
        except AcademicYear.MultipleObjectsReturned:
            return Response(
                {'error': 'Multiple current academic years found. Please fix data integrity.'}, 
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )


class GradeViewSet(viewsets.ModelViewSet):
    """ViewSet for managing grades"""
    queryset = Grade.objects.all()
    serializer_class = GradeSerializer
    permission_classes = [IsAuthenticated]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter]
    filterset_fields = ['school']
    search_fields = ['name', 'description']

    @action(detail=True, methods=['get'])
    def classrooms(self, request, pk=None):
        """Get all classrooms for this grade"""
        grade = self.get_object()
        classrooms = ClassRoom.objects.filter(grade=grade).select_related(
            'grade', 'school', 'academic_year', 'class_teacher'
        )
        serializer = ClassRoomReadSerializer(classrooms, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)


class SubjectViewSet(viewsets.ModelViewSet):
    """ViewSet for managing subjects"""
    queryset = Subject.objects.all()
    permission_classes = [IsAuthenticated]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter]
    filterset_fields = ['school', 'grades']
    search_fields = ['name', 'code']

    def get_serializer_class(self):
        if self.action in ['list', 'retrieve']:
            return SubjectReadSerializer
        return SubjectSerializer

    def get_queryset(self):
        """Optimize queryset with prefetch_related"""
        queryset = super().get_queryset()
        if self.action in ['list', 'retrieve']:
            queryset = queryset.prefetch_related('grades')
        return queryset

    @action(detail=True, methods=['get'])
    def teachers(self, request, pk=None):
        """Get teachers teaching this subject"""
        subject = self.get_object()
        teachers = Teacher.objects.filter(
            subjects=subject, 
            is_active=True
        ).select_related('user', 'school')
        
        serializer = TeacherReadSerializer(teachers, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)


class TeacherViewSet(viewsets.ModelViewSet):
    """ViewSet for managing teachers"""
    queryset = Teacher.objects.all()
    permission_classes = [IsAuthenticated]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['school', 'subjects', 'is_active', 'gender']
    search_fields = ['user__username', 'user__first_name', 'user__last_name', 'phone']
    ordering_fields = ['user__first_name', 'user__last_name', 'date_joined']
    ordering = ['user__first_name']

    def get_serializer_class(self):
        if self.action in ['list', 'retrieve']:
            return TeacherReadSerializer
        return TeacherSerializer

    def get_queryset(self):
        """Optimize queryset"""
        queryset = super().get_queryset()
        if self.action in ['list', 'retrieve']:
            queryset = queryset.select_related('user', 'school').prefetch_related('subjects')
        return queryset

    @action(detail=True, methods=['get'])
    def schedule(self, request, pk=None):
        """Get teacher's teaching schedule"""
        teacher = self.get_object()
        assignments = TeacherSubjectClass.objects.filter(
            teacher=teacher
        ).select_related('teacher', 'subject', 'classroom', 'academic_year')
        
        serializer = TeacherSubjectClassSerializer(assignments, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

    @action(detail=True, methods=['get'])
    def classes(self, request, pk=None):
        """Get all classes taught by teacher"""
        teacher = self.get_object()
        classrooms = ClassRoom.objects.filter(
            Q(class_teacher=teacher) |
            Q(id__in=TeacherSubjectClass.objects.filter(
                teacher=teacher
            ).values_list('classroom_id', flat=True))
        ).distinct().select_related('grade', 'school', 'academic_year', 'class_teacher')
        
        serializer = ClassRoomReadSerializer(classrooms, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)


class ClassRoomViewSet(viewsets.ModelViewSet):
    """ViewSet for managing classrooms"""
    queryset = ClassRoom.objects.all()
    permission_classes = [IsAuthenticated]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['school', 'grade', 'academic_year', 'class_teacher']
    search_fields = ['name', 'room_number']
    ordering_fields = ['name', 'room_number']
    ordering = ['name']

    def get_serializer_class(self):
        if self.action in ['list', 'retrieve']:
            return ClassRoomReadSerializer
        return ClassRoomSerializer

    def get_queryset(self):
        """Optimize queryset"""
        queryset = super().get_queryset()
        if self.action in ['list', 'retrieve']:
            queryset = queryset.select_related(
                'school', 'grade', 'academic_year', 'class_teacher'
            )
        return queryset

    @action(detail=True, methods=['get'])
    def students(self, request, pk=None):
        """Get all students in classroom"""
        classroom = self.get_object()
        students = Student.objects.filter(
            classroom=classroom, 
            is_active=True
        ).select_related('school', 'classroom')
        
        serializer = StudentReadSerializer(students, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

    @action(detail=True, methods=['get'])
    def subjects(self, request, pk=None):
        """Get all subjects taught in classroom"""
        classroom = self.get_object()
        subject_ids = TeacherSubjectClass.objects.filter(
            classroom=classroom
        ).values_list('subject_id', flat=True)
        
        subjects = Subject.objects.filter(id__in=subject_ids).prefetch_related('grades')
        serializer = SubjectReadSerializer(subjects, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

    @action(detail=True, methods=['get'])
    def statistics(self, request, pk=None):
        """Get classroom statistics"""
        classroom = self.get_object()
        student_count = Student.objects.filter(
            classroom=classroom, 
            is_active=True
        ).count()
        
        capacity_percentage = 0
        if classroom.capacity and classroom.capacity > 0:
            capacity_percentage = round((student_count / classroom.capacity) * 100, 2)
        
        stats = {
            'total_students': student_count,
            'capacity_used': student_count,
            'capacity_total': classroom.capacity,
            'capacity_percentage': capacity_percentage,
            'available_seats': max(0, classroom.capacity - student_count) if classroom.capacity else 0,
        }
        return Response(stats, status=status.HTTP_200_OK)


class StudentViewSet(viewsets.ModelViewSet):
    """ViewSet for managing students"""
    queryset = Student.objects.all()
    permission_classes = [IsAuthenticated]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['school', 'classroom', 'is_active', 'gender']
    search_fields = ['student_id', 'first_name', 'last_name', 'parent_name', 'parent_phone']
    ordering_fields = ['first_name', 'last_name', 'date_of_birth', 'admission_date']
    ordering = ['first_name', 'last_name']

    def get_serializer_class(self):
        if self.action in ['list', 'retrieve']:
            return StudentReadSerializer
        return StudentSerializer

    def get_queryset(self):
        """Optimize queryset"""
        queryset = super().get_queryset()
        if self.action in ['list', 'retrieve']:
            queryset = queryset.select_related('school', 'classroom')
        return queryset

    @action(detail=True, methods=['get'])
    def attendance_report(self, request, pk=None):
        """Get student attendance report"""
        student = self.get_object()
        
        try:
            days = int(request.query_params.get('days', 30))
            if days <= 0 or days > 365:
                return Response(
                    {'error': 'Days parameter must be between 1 and 365'}, 
                    status=status.HTTP_400_BAD_REQUEST
                )
        except ValueError:
            return Response(
                {'error': 'Invalid days parameter'}, 
                status=status.HTTP_400_BAD_REQUEST
            )
        
        start_date = timezone.now().date() - timedelta(days=days)
        
        attendances = Attendance.objects.filter(
            student=student, 
            date__gte=start_date
        ).select_related('student', 'subject')
        
        total = attendances.count()
        present = attendances.filter(status='Present').count()
        absent = attendances.filter(status='Absent').count()
        late = attendances.filter(status='Late').count()
        
        attendance_percentage = round((present / total * 100), 2) if total > 0 else 0
        
        return Response({
            'student': StudentReadSerializer(student).data,
            'period_days': days,
            'start_date': start_date,
            'end_date': timezone.now().date(),
            'total_days': total,
            'present_days': present,
            'absent_days': absent,
            'late_days': late,
            'attendance_percentage': attendance_percentage,
            'recent_attendance': AttendanceReadSerializer(
                attendances.order_by('-date')[:10], many=True
            ).data
        }, status=status.HTTP_200_OK)

    @action(detail=True, methods=['get'])
    def exam_results(self, request, pk=None):
        """Get student exam results"""
        student = self.get_object()
        results = ExamResult.objects.filter(
            student=student
        ).select_related('exam', 'exam__subject', 'student')
        
        if not results.exists():
            return Response({
                'student': StudentReadSerializer(student).data,
                'results': [],
                'average_percentage': 0,
                'total_exams': 0,
                'message': 'No exam results found for this student'
            }, status=status.HTTP_200_OK)
        
        # حساب المتوسط بشكل أفضل
        total_percentage = 0
        valid_results = 0
        
        for result in results:
            if result.exam.total_marks > 0:
                percentage = (result.marks_obtained / result.exam.total_marks) * 100
                total_percentage += percentage
                valid_results += 1
        
        average_percentage = round(total_percentage / valid_results, 2) if valid_results > 0 else 0
        
        return Response({
            'student': StudentReadSerializer(student).data,
            'results': ExamResultSerializer(results, many=True).data,
            'average_percentage': average_percentage,
            'total_exams': valid_results,
            'highest_percentage': round(max(
                (r.marks_obtained / r.exam.total_marks * 100) 
                for r in results if r.exam.total_marks > 0
            ), 2) if valid_results > 0 else 0,
            'lowest_percentage': round(min(
                (r.marks_obtained / r.exam.total_marks * 100) 
                for r in results if r.exam.total_marks > 0
            ), 2) if valid_results > 0 else 0,
        }, status=status.HTTP_200_OK)


class AttendanceViewSet(viewsets.ModelViewSet):
    """ViewSet for managing attendance"""
    queryset = Attendance.objects.all()
    permission_classes = [IsAuthenticated]
    filter_backends = [DjangoFilterBackend, filters.OrderingFilter]
    filterset_fields = ['student', 'subject', 'status', 'date']
    ordering_fields = ['date']
    ordering = ['-date']

    def get_serializer_class(self):
        if self.action in ['list', 'retrieve']:
            return AttendanceReadSerializer
        return AttendanceSerializer

    def get_queryset(self):
        """Optimize queryset"""
        queryset = super().get_queryset()
        if self.action in ['list', 'retrieve']:
            queryset = queryset.select_related('student', 'subject', 'recorded_by')
        return queryset

    def perform_create(self, serializer):
        """Save attendance with current user"""
        serializer.save(recorded_by=self.request.user)

    @action(detail=False, methods=['post'])
    def bulk_create(self, request):
        """Create multiple attendance records"""
        attendance_list = request.data.get('attendances', [])
        
        if not attendance_list:
            return Response(
                {'error': 'Attendance list is required'}, 
                status=status.HTTP_400_BAD_REQUEST
            )
        
        if not isinstance(attendance_list, list):
            return Response(
                {'error': 'Attendances must be a list'}, 
                status=status.HTTP_400_BAD_REQUEST
            )
        
        created_records = []
        errors = []
        
        for index, attendance_data in enumerate(attendance_list):
            # إضافة المستخدم الحالي
            attendance_data['recorded_by'] = request.user.id
            serializer = AttendanceSerializer(data=attendance_data)
            
            if serializer.is_valid():
                serializer.save()
                created_records.append(serializer.data)
            else:
                errors.append({
                    'index': index,
                    'data': attendance_data,
                    'errors': serializer.errors
                })
        
        response_status = status.HTTP_201_CREATED if created_records else status.HTTP_400_BAD_REQUEST
        
        return Response({
            'created': len(created_records),
            'failed': len(errors),
            'total': len(attendance_list),
            'created_records': created_records,
            'errors': errors
        }, status=response_status)

    @action(detail=False, methods=['get'])
    def classroom_report(self, request):
        """Get attendance report for classroom"""
        classroom_id = request.query_params.get('classroom_id')
        date_str = request.query_params.get('date')
        
        if not classroom_id:
            return Response(
                {'error': 'Classroom ID is required'}, 
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # التحقق من وجود الفصل
        try:
            classroom = ClassRoom.objects.get(id=classroom_id)
        except ClassRoom.DoesNotExist:
            return Response(
                {'error': 'Classroom not found'}, 
                status=status.HTTP_404_NOT_FOUND
            )
        
        # تحديد التاريخ
        if date_str:
            try:
                from datetime import datetime
                report_date = datetime.strptime(date_str, '%Y-%m-%d').date()
            except ValueError:
                return Response(
                    {'error': 'Invalid date format. Use YYYY-MM-DD'}, 
                    status=status.HTTP_400_BAD_REQUEST
                )
        else:
            report_date = timezone.now().date()
        
        students = Student.objects.filter(
            classroom_id=classroom_id, 
            is_active=True
        )
        
        attendance_records = Attendance.objects.filter(
            student__in=students, 
            date=report_date
        ).select_related('student', 'subject', 'recorded_by')
        
        present_count = attendance_records.filter(status='Present').count()
        absent_count = attendance_records.filter(status='Absent').count()
        late_count = attendance_records.filter(status='Late').count()
        
        total_students = students.count()
        attendance_percentage = round((present_count / total_students * 100), 2) if total_students > 0 else 0
        
        return Response({
            'date': report_date,
            'classroom': {
                'id': classroom.id,
                'name': classroom.name,
                'room_number': classroom.room_number
            },
            'total_students': total_students,
            'present': present_count,
            'absent': absent_count,
            'late': late_count,
            'not_marked': total_students - attendance_records.count(),
            'attendance_percentage': attendance_percentage,
            'records': AttendanceReadSerializer(attendance_records, many=True).data
        }, status=status.HTTP_200_OK)


class ExamViewSet(viewsets.ModelViewSet):
    """ViewSet for managing exams"""
    queryset = Exam.objects.all()
    serializer_class = ExamSerializer
    permission_classes = [IsAuthenticated]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['subject', 'classroom', 'exam_type']
    search_fields = ['name', 'description']
    ordering_fields = ['exam_date', 'total_marks']
    ordering = ['-exam_date']

    def get_queryset(self):
        """Optimize queryset"""
        queryset = super().get_queryset()
        if self.action in ['list', 'retrieve']:
            queryset = queryset.select_related('subject', 'classroom')
        return queryset

    @action(detail=True, methods=['get'])
    def results(self, request, pk=None):
        """Get all results for exam"""
        exam = self.get_object()
        results = ExamResult.objects.filter(exam=exam).select_related('student', 'exam')
        
        if not results.exists():
            return Response({
                'exam': ExamSerializer(exam).data,
                'results': [],
                'statistics': {
                    'total_students': 0,
                    'average_marks': 0,
                    'average_percentage': 0,
                    'highest_marks': 0,
                    'lowest_marks': 0,
                    'pass_count': 0,
                    'fail_count': 0,
                    'pass_percentage': 0
                },
                'message': 'No results found for this exam'
            }, status=status.HTTP_200_OK)
        
        marks_list = [r.marks_obtained for r in results]
        pass_marks = exam.total_marks * 0.5  # 50% للنجاح
        pass_count = results.filter(marks_obtained__gte=pass_marks).count()
        fail_count = results.count() - pass_count
        
        average_marks = round(sum(marks_list) / len(marks_list), 2)
        average_percentage = round((average_marks / exam.total_marks * 100), 2)
        
        return Response({
            'exam': ExamSerializer(exam).data,
            'results': ExamResultSerializer(results, many=True).data,
            'statistics': {
                'total_students': results.count(),
                'average_marks': average_marks,
                'average_percentage': average_percentage,
                'highest_marks': max(marks_list),
                'lowest_marks': min(marks_list),
                'pass_count': pass_count,
                'fail_count': fail_count,
                'pass_percentage': round((pass_count / results.count() * 100), 2)
            }
        }, status=status.HTTP_200_OK)

    @action(detail=True, methods=['get'])
    def top_performers(self, request, pk=None):
        """Get top performing students"""
        exam = self.get_object()
        
        try:
            limit = int(request.query_params.get('limit', 10))
            if limit <= 0 or limit > 100:
                return Response(
                    {'error': 'Limit must be between 1 and 100'}, 
                    status=status.HTTP_400_BAD_REQUEST
                )
        except ValueError:
            return Response(
                {'error': 'Invalid limit parameter'}, 
                status=status.HTTP_400_BAD_REQUEST
            )
        
        top_results = ExamResult.objects.filter(
            exam=exam
        ).select_related('student', 'exam').order_by('-marks_obtained')[:limit]
        
        return Response({
            'exam_name': exam.name,
            'limit': limit,
            'count': top_results.count(),
            'top_performers': ExamResultSerializer(top_results, many=True).data
        }, status=status.HTTP_200_OK)


class ExamResultViewSet(viewsets.ModelViewSet):
    """ViewSet for managing exam results"""
    queryset = ExamResult.objects.all()
    serializer_class = ExamResultSerializer
    permission_classes = [IsAuthenticated]
    filter_backends = [DjangoFilterBackend, filters.OrderingFilter]
    filterset_fields = ['exam', 'student', 'grade']
    ordering_fields = ['marks_obtained', 'grade']
    ordering = ['-marks_obtained']

    def get_queryset(self):
        """Optimize queryset"""
        queryset = super().get_queryset()
        if self.action in ['list', 'retrieve']:
            queryset = queryset.select_related('exam', 'student', 'exam__subject')
        return queryset

    @action(detail=False, methods=['post'])
    def bulk_create(self, request):
        """Create multiple exam results"""
        results_list = request.data.get('results', [])
        
        if not results_list:
            return Response(
                {'error': 'Results list is required'}, 
                status=status.HTTP_400_BAD_REQUEST
            )
        
        if not isinstance(results_list, list):
            return Response(
                {'error': 'Results must be a list'}, 
                status=status.HTTP_400_BAD_REQUEST
            )
        
        created_results = []
        errors = []
        
        for index, result_data in enumerate(results_list):
            serializer = ExamResultSerializer(data=result_data)
            if serializer.is_valid():
                serializer.save()
                created_results.append(serializer.data)
            else:
                errors.append({
                    'index': index,
                    'data': result_data,
                    'errors': serializer.errors
                })
        
        response_status = status.HTTP_201_CREATED if created_results else status.HTTP_400_BAD_REQUEST
        
        return Response({
            'created': len(created_results),
            'failed': len(errors),
            'total': len(results_list),
            'created_records': created_results,
            'errors': errors
        }, status=response_status)

    @action(detail=False, methods=['get'])
    def subject_analysis(self, request):
        """Analyze performance by subject"""
        subject_id = request.query_params.get('subject_id')
        
        if not subject_id:
            return Response(
                {'error': 'Subject ID is required'}, 
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # التحقق من وجود المادة
        try:
            subject = Subject.objects.get(id=subject_id)
        except Subject.DoesNotExist:
            return Response(
                {'error': 'Subject not found'}, 
                status=status.HTTP_404_NOT_FOUND
            )
        
        exams = Exam.objects.filter(subject_id=subject_id)
        results = ExamResult.objects.filter(exam__in=exams)
        
        if not results.exists():
            return Response({
                'subject': {
                    'id': subject.id,
                    'name': subject.name,
                    'code': subject.code
                },
                'total_exams': 0,
                'total_results': 0,
                'statistics': {},
                'message': 'No results found for this subject'
            }, status=status.HTTP_200_OK)
        
        total_marks = sum(r.marks_obtained for r in results)
        total_possible = sum(r.exam.total_marks for r in results)
        
        grade_distribution = {
            'A': results.filter(grade='A').count(),
            'B': results.filter(grade='B').count(),
            'C': results.filter(grade='C').count(),
            'D': results.filter(grade='D').count(),
            'F': results.filter(grade='F').count(),
        }
        
        return Response({
            'subject': {
                'id': subject.id,
                'name': subject.name,
                'code': subject.code
            },
            'total_exams': exams.count(),
            'total_results': results.count(),
            'average_percentage': round((total_marks / total_possible * 100), 2) if total_possible > 0 else 0,
            'grade_distribution': grade_distribution,
            'total_students': results.values('student').distinct().count()
        }, status=status.HTTP_200_OK)


class TeacherSubjectClassViewSet(viewsets.ModelViewSet):
    """ViewSet for teacher-subject-class assignments"""
    queryset = TeacherSubjectClass.objects.all()
    serializer_class = TeacherSubjectClassSerializer
    permission_classes = [IsAuthenticated]
    filter_backends = [DjangoFilterBackend, filters.OrderingFilter]
    filterset_fields = ['teacher', 'subject', 'classroom', 'academic_year']
    ordering_fields = ['created_at']
    ordering = ['-created_at']

    def get_queryset(self):
        """Optimize queryset"""
        queryset = super().get_queryset()
        if self.action in ['list', 'retrieve']:
            queryset = queryset.select_related(
                'teacher', 'subject', 'classroom', 'academic_year'
            )
        return queryset

    @action(detail=False, methods=['get'])
    def by_teacher(self, request):
        """Get all assignments for a teacher"""
        teacher_id = request.query_params.get('teacher_id')
        
        if not teacher_id:
            return Response(
                {'error': 'Teacher ID is required'}, 
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # التحقق من وجود المعلم
        try:
            teacher = Teacher.objects.get(id=teacher_id)
        except Teacher.DoesNotExist:
            return Response(
                {'error': 'Teacher not found'}, 
                status=status.HTTP_404_NOT_FOUND
            )
        
        assignments = self.get_queryset().filter(teacher_id=teacher_id)
        serializer = self.get_serializer(assignments, many=True)
        
        return Response({
            'teacher': {
                'id': teacher.id,
                'name': f"{teacher.user.first_name} {teacher.user.last_name}",
                'phone': teacher.phone
            },
            'total_assignments': assignments.count(),
            'assignments': serializer.data
        }, status=status.HTTP_200_OK)