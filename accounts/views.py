from rest_framework import status, generics, permissions
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework_simplejwt.views import TokenObtainPairView
from django.contrib.auth.models import User
from django.contrib.auth import logout

from .serializers import (
    RegisterSerializer,
    UserSerializer,
    ChangePasswordSerializer,
    UserProfileUpdateSerializer
)


class RegisterView(generics.CreateAPIView):
    """
    API endpoint for user registration
    
    POST /api/accounts/register/
    {
        "username": "john_doe",
        "email": "john@example.com",
        "password": "SecurePass123!",
        "password2": "SecurePass123!",
        "first_name": "John",
        "last_name": "Doe"
    }
    """
    queryset = User.objects.all()
    serializer_class = RegisterSerializer
    permission_classes = [permissions.AllowAny]

    def create(self, request, *args, **kwargs):
        """Create new user and return tokens"""
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        
        # إنشاء tokens للمستخدم الجديد
        refresh = RefreshToken.for_user(user)
        
        # إرجاع بيانات المستخدم مع الـ tokens
        return Response({
            'user': {
                'id': user.id,
                'username': user.username,
                'email': user.email,
                'first_name': user.first_name,
                'last_name': user.last_name,
            },
            'tokens': {
                'refresh': str(refresh),
                'access': str(refresh.access_token),
            },
            'message': 'User registered successfully'
        }, status=status.HTTP_201_CREATED)


class CustomTokenObtainPairView(TokenObtainPairView):
    """
    Custom login view that returns user data along with tokens
    
    POST /api/accounts/login/
    {
        "username": "john_doe",
        "password": "SecurePass123!"
    }
    """
    
    def post(self, request, *args, **kwargs):
        """Override to add user data to response"""
        response = super().post(request, *args, **kwargs)
        
        if response.status_code == 200:
            # الحصول على المستخدم
            username = request.data.get('username')
            try:
                user = User.objects.get(username=username)
                response.data['user'] = UserSerializer(user).data
                response.data['message'] = 'Login successful'
            except User.DoesNotExist:
                pass
        
        return response


class LogoutView(APIView):
    """
    API endpoint for user logout
    
    POST /api/accounts/logout/
    {
        "refresh": "refresh_token_here"
    }
    """
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        """Blacklist the refresh token"""
        try:
            refresh_token = request.data.get("refresh")
            
            if not refresh_token:
                return Response(
                    {"error": "Refresh token is required"},
                    status=status.HTTP_400_BAD_REQUEST
                )
            
            token = RefreshToken(refresh_token)
            token.blacklist()
            
            # تسجيل الخروج من الجلسة
            logout(request)
            
            return Response(
                {"message": "Logout successful"},
                status=status.HTTP_200_OK
            )
        except Exception as e:
            return Response(
                {"error": str(e)},
                status=status.HTTP_400_BAD_REQUEST
            )


class UserProfileView(generics.RetrieveUpdateAPIView):
    """
    API endpoint for viewing and updating user profile
    
    GET /api/accounts/profile/
    PUT /api/accounts/profile/
    {
        "first_name": "John",
        "last_name": "Doe",
        "email": "newemail@example.com"
    }
    """
    serializer_class = UserProfileUpdateSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_object(self):
        """Return the current user"""
        return self.request.user

    def retrieve(self, request, *args, **kwargs):
        """Get user profile"""
        user = self.get_object()
        serializer = UserSerializer(user)
        return Response(serializer.data, status=status.HTTP_200_OK)

    def update(self, request, *args, **kwargs):
        """Update user profile"""
        partial = kwargs.pop('partial', False)
        instance = self.get_object()
        serializer = self.get_serializer(instance, data=request.data, partial=partial)
        serializer.is_valid(raise_exception=True)
        self.perform_update(serializer)

        return Response({
            'user': UserSerializer(instance).data,
            'message': 'Profile updated successfully'
        }, status=status.HTTP_200_OK)


class ChangePasswordView(APIView):
    """
    API endpoint for changing password
    
    POST /api/accounts/change-password/
    {
        "old_password": "OldPass123!",
        "new_password": "NewPass123!",
        "new_password2": "NewPass123!"
    }
    """
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        """Change user password"""
        serializer = ChangePasswordSerializer(
            data=request.data,
            context={'request': request}
        )
        
        if serializer.is_valid():
            serializer.save()
            return Response({
                'message': 'Password changed successfully'
            }, status=status.HTTP_200_OK)
        
        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


class UserListView(generics.ListAPIView):
    """
    API endpoint for listing all users (admin only)
    
    GET /api/accounts/users/
    """
    queryset = User.objects.all().order_by('-date_joined')
    serializer_class = UserSerializer
    permission_classes = [permissions.IsAdminUser]


class UserDetailView(generics.RetrieveAPIView):
    """
    API endpoint for viewing user details (admin only)
    
    GET /api/accounts/users/{id}/
    """
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [permissions.IsAdminUser]


class DeleteAccountView(APIView):
    """
    API endpoint for deleting user account
    
    DELETE /api/accounts/delete/
    {
        "password": "CurrentPassword123!"
    }
    """
    permission_classes = [permissions.IsAuthenticated]

    def delete(self, request):
        """Delete user account after password confirmation"""
        password = request.data.get('password')
        
        if not password:
            return Response(
                {"error": "Password is required to delete account"},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        user = request.user
        
        # التحقق من كلمة المرور
        if not user.check_password(password):
            return Response(
                {"error": "Incorrect password"},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # حذف الحساب
        username = user.username
        user.delete()
        
        return Response(
            {"message": f"Account '{username}' deleted successfully"},
            status=status.HTTP_200_OK
        )