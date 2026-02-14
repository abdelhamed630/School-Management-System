from django.test import TestCase
from django.contrib.auth.models import User
from rest_framework.test import APIClient
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken


class AuthenticationTestCase(TestCase):
    """Test cases for authentication endpoints"""
    
    def setUp(self):
        """Set up test client and test user"""
        self.client = APIClient()
        self.register_url = '/api/accounts/register/'
        self.login_url = '/api/accounts/login/'
        self.logout_url = '/api/accounts/logout/'
        self.profile_url = '/api/accounts/profile/'
        
        # بيانات مستخدم تجريبي
        self.user_data = {
            'username': 'testuser',
            'email': 'test@example.com',
            'password': 'TestPass123!',
            'password2': 'TestPass123!',
            'first_name': 'Test',
            'last_name': 'User'
        }
        
        # إنشاء مستخدم للاختبار
        self.test_user = User.objects.create_user(
            username='existinguser',
            email='existing@example.com',
            password='ExistingPass123!'
        )

    def test_user_registration_success(self):
        """Test successful user registration"""
        response = self.client.post(self.register_url, self.user_data)
        
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertIn('user', response.data)
        self.assertIn('tokens', response.data)
        self.assertEqual(response.data['user']['username'], 'testuser')
        self.assertTrue(User.objects.filter(username='testuser').exists())

    def test_user_registration_password_mismatch(self):
        """Test registration with mismatched passwords"""
        data = self.user_data.copy()
        data['password2'] = 'DifferentPass123!'
        
        response = self.client.post(self.register_url, data)
        
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    def test_user_registration_duplicate_username(self):
        """Test registration with existing username"""
        data = self.user_data.copy()
        data['username'] = 'existinguser'
        
        response = self.client.post(self.register_url, data)
        
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn('username', response.data)

    def test_user_registration_duplicate_email(self):
        """Test registration with existing email"""
        data = self.user_data.copy()
        data['email'] = 'existing@example.com'
        
        response = self.client.post(self.register_url, data)
        
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn('email', response.data)

    def test_user_registration_weak_password(self):
        """Test registration with weak password"""
        data = self.user_data.copy()
        data['password'] = '123'
        data['password2'] = '123'
        
        response = self.client.post(self.register_url, data)
        
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    def test_user_login_success(self):
        """Test successful login"""
        login_data = {
            'username': 'existinguser',
            'password': 'ExistingPass123!'
        }
        
        response = self.client.post(self.login_url, login_data)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('access', response.data)
        self.assertIn('refresh', response.data)
        self.assertIn('user', response.data)

    def test_user_login_invalid_credentials(self):
        """Test login with invalid credentials"""
        login_data = {
            'username': 'existinguser',
            'password': 'WrongPassword123!'
        }
        
        response = self.client.post(self.login_url, login_data)
        
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_user_logout_success(self):
        """Test successful logout"""
        # الحصول على token
        refresh = RefreshToken.for_user(self.test_user)
        
        # تسجيل الدخول
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {refresh.access_token}')
        
        # تسجيل الخروج
        logout_data = {'refresh': str(refresh)}
        response = self.client.post(self.logout_url, logout_data)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)

    def test_get_user_profile(self):
        """Test getting user profile"""
        # تسجيل الدخول
        refresh = RefreshToken.for_user(self.test_user)
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {refresh.access_token}')
        
        response = self.client.get(self.profile_url)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['username'], 'existinguser')

    def test_update_user_profile(self):
        """Test updating user profile"""
        # تسجيل الدخول
        refresh = RefreshToken.for_user(self.test_user)
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {refresh.access_token}')
        
        update_data = {
            'first_name': 'Updated',
            'last_name': 'Name'
        }
        
        response = self.client.put(self.profile_url, update_data)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.test_user.refresh_from_db()
        self.assertEqual(self.test_user.first_name, 'Updated')

    def test_change_password_success(self):
        """Test successful password change"""
        refresh = RefreshToken.for_user(self.test_user)
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {refresh.access_token}')
        
        change_data = {
            'old_password': 'ExistingPass123!',
            'new_password': 'NewPassword123!',
            'new_password2': 'NewPassword123!'
        }
        
        response = self.client.post('/api/accounts/change-password/', change_data)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        
        # التحقق من أن كلمة المرور تغيرت
        self.test_user.refresh_from_db()
        self.assertTrue(self.test_user.check_password('NewPassword123!'))

    def test_change_password_wrong_old_password(self):
        """Test password change with wrong old password"""
        refresh = RefreshToken.for_user(self.test_user)
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {refresh.access_token}')
        
        change_data = {
            'old_password': 'WrongOldPass123!',
            'new_password': 'NewPassword123!',
            'new_password2': 'NewPassword123!'
        }
        
        response = self.client.post('/api/accounts/change-password/', change_data)
        
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    def test_unauthorized_access_to_profile(self):
        """Test accessing profile without authentication"""
        response = self.client.get(self.profile_url)
        
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_token_refresh(self):
        """Test token refresh"""
        refresh = RefreshToken.for_user(self.test_user)
        
        refresh_data = {'refresh': str(refresh)}
        response = self.client.post('/api/accounts/token/refresh/', refresh_data)
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('access', response.data)


class AdminEndpointsTestCase(TestCase):
    """Test cases for admin endpoints"""
    
    def setUp(self):
        """Set up test client and users"""
        self.client = APIClient()
        
        # إنشاء مستخدم عادي
        self.normal_user = User.objects.create_user(
            username='normaluser',
            password='NormalPass123!'
        )
        
        # إنشاء مستخدم admin
        self.admin_user = User.objects.create_superuser(
            username='adminuser',
            email='admin@example.com',
            password='AdminPass123!'
        )

    def test_admin_can_list_users(self):
        """Test that admin can list all users"""
        refresh = RefreshToken.for_user(self.admin_user)
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {refresh.access_token}')
        
        response = self.client.get('/api/accounts/users/')
        
        self.assertEqual(response.status_code, status.HTTP_200_OK)

    def test_normal_user_cannot_list_users(self):
        """Test that normal user cannot list all users"""
        refresh = RefreshToken.for_user(self.normal_user)
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {refresh.access_token}')
        
        response = self.client.get('/api/accounts/users/')
        
        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)