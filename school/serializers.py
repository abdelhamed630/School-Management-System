from rest_framework import serializers
from .models import (
    School,
    AcademicYear,
    Grade,
    Subject,
    Teacher,
    ClassRoom,
    Student,
    TeacherSubjectClass,
    Attendance,
    Exam,
    ExamResult
)


class SchoolSerializer(serializers.ModelSerializer):

    class Meta:
        model = School
        fields = [
            "id",
            "name",
            "address",
            "phone",
            "email",
            "established_date",
            "principal_name",
        ]
        

class AcademicYearSerializer(serializers.ModelSerializer):

    class Meta:
        model = AcademicYear
        fields = [
            "id",
            "school",
            "name",
            "start_date",
            "end_date",
            "is_current",
        ]
        
        
class GradeSerializer(serializers.ModelSerializer):

    class Meta:
        model = Grade
        fields = [
            "id",
            "school",
            "name",
            "description",
        ]
        
class SubjectSerializer(serializers.ModelSerializer):

    class Meta:
        model = Subject
        fields = [
            "id",
            "school",
            "name",
            "code",
            "description",
            "grades",
        ]
        
        
class SubjectReadSerializer(serializers.ModelSerializer):

    grades = serializers.StringRelatedField(many=True)

    class Meta:
        model = Subject
        fields = [
            "id",
            "school",
            "name",
            "code",
            "description",
            "grades",
        ]
        
        
class TeacherSerializer(serializers.ModelSerializer):

    class Meta:
        model = Teacher
        fields = [
            "id",
            "school",
            "user",
            "gender",
            "date_of_birth",
            "phone",
            "address",
            "hire_date",
            "subjects",
            "photo",
            "is_active",
        ]
        
        
        
class TeacherReadSerializer(serializers.ModelSerializer):

    user = serializers.StringRelatedField()
    subjects = serializers.StringRelatedField(many=True)

    class Meta:
        model = Teacher
        fields = [
            "id",
            "user",
            "gender",
            "phone",
            "hire_date",
            "subjects",
            "is_active",
        ]
        
        
        
        
class ClassRoomSerializer(serializers.ModelSerializer):

    class Meta:
        model = ClassRoom
        fields = [
            "id",
            "school",
            "name",
            "grade",
            "academic_year",
            "room_number",
            "capacity",
            "class_teacher",
        ]
        
        
        
        
class ClassRoomReadSerializer(serializers.ModelSerializer):

    grade = serializers.StringRelatedField()
    class_teacher = serializers.StringRelatedField()

    class Meta:
        model = ClassRoom
        fields = [
            "id",
            "name",
            "grade",
            "room_number",
            "capacity",
            "class_teacher",
        ]
        
        
        
        
class StudentSerializer(serializers.ModelSerializer):

    class Meta:
        model = Student
        read_only_fields = ["student_id"]
        fields = [
            "id",
            "student_id",
            "school",
            "user",
            "first_name",
            "last_name",
            "gender",
            "date_of_birth",
            "classroom",
            "admission_date",
            "parent_name",
            "parent_phone",
            "parent_email",
            "address",
            "photo",
            "is_active",
        ]
        
        
        
        
class StudentReadSerializer(serializers.ModelSerializer):

    classroom = serializers.StringRelatedField()
    user = serializers.StringRelatedField()

    class Meta:
        model = Student
        fields = [
            "id",
            "student_id",
            "first_name",
            "last_name",
            "classroom",
            "parent_name",
            "parent_phone",
            "is_active",
        ]
        
        
        
        
class TeacherSubjectClassSerializer(serializers.ModelSerializer):

    class Meta:
        model = TeacherSubjectClass
        fields = [
            "id",
            "teacher",
            "subject",
            "classroom",
            "academic_year",
        ]
        
        
        
        
        
class AttendanceSerializer(serializers.ModelSerializer):

    class Meta:
        model = Attendance
        fields = [
            "id",
            "student",
            "subject",
            "date",
            "status",
            "notes",
            "recorded_by",
        ]
        
        
        
        
        
class AttendanceReadSerializer(serializers.ModelSerializer):

    student = serializers.StringRelatedField()
    subject = serializers.StringRelatedField()
    recorded_by = serializers.StringRelatedField()

    class Meta:
        model = Attendance
        fields = [
            "id",
            "student",
            "subject",
            "date",
            "status",
        ]
        
        
        
        
        
class ExamSerializer(serializers.ModelSerializer):

    class Meta:
        model = Exam
        fields = [
            "id",
            "name",
            "subject",
            "classroom",
            "exam_type",
            "exam_date",
            "total_marks",
            "duration_minutes",
        ]
        
        
        
        
        
class ExamResultSerializer(serializers.ModelSerializer):

    class Meta:
        model = ExamResult
        fields = [
            "id",
            "exam",
            "student",
            "marks_obtained",
            "grade",
            "remarks",
        ]
        read_only_fields = ["grade"]

    def validate(self, data):

        if data["marks_obtained"] > data["exam"].total_marks:
            raise serializers.ValidationError(
                "Marks cannot exceed total marks"
            )

        return data
    
    
    
    
