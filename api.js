// API Helper - Contains all API calls and configuration
const API_BASE_URL = 'http://localhost:5000/api';

// Get token from localStorage
const getToken = () => localStorage.getItem('token');

// Set token in localStorage
const setToken = (token) => localStorage.setItem('token', token);

// Remove token from localStorage
const removeToken = () => localStorage.removeItem('token');

// Get user from localStorage
const getUser = () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
};

// Set user in localStorage
const setUser = (user) => localStorage.setItem('user', JSON.stringify(user));

// Remove user from localStorage
const removeUser = () => localStorage.removeItem('user');

// Helper function to make API requests
async function apiRequest(endpoint, method = 'GET', body = null) {
    try {
        const options = {
            method,
            headers: {
                'Content-Type': 'application/json',
            },
        };

        const token = getToken();
        if (token) {
            options.headers['Authorization'] = `Bearer ${token}`;
        }

        if (body) {
            options.body = JSON.stringify(body);
        }

        const response = await fetch(`${API_BASE_URL}${endpoint}`, options);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'An error occurred');
        }

        return data;
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
}

// ==========================================
// Authentication APIs
// ==========================================

async function registerUser(name, email, password, confirmPassword, role = 'student') {
    return apiRequest('/auth/register', 'POST', {
        name,
        email,
        password,
        confirmPassword,
        role,
    });
}

async function loginUser(email, password) {
    return apiRequest('/auth/login', 'POST', {
        email,
        password,
    });
}

async function getCurrentUser() {
    return apiRequest('/auth/me', 'GET');
}

// ==========================================
// Course APIs
// ==========================================

async function getAllCourses() {
    return apiRequest('/courses', 'GET');
}

async function getCourse(courseId) {
    return apiRequest(`/courses/${courseId}`, 'GET');
}

async function createCourse(courseData) {
    return apiRequest('/courses', 'POST', courseData);
}

async function updateCourse(courseId, courseData) {
    return apiRequest(`/courses/${courseId}`, 'PUT', courseData);
}

async function deleteCourse(courseId) {
    return apiRequest(`/courses/${courseId}`, 'DELETE');
}

async function enrollCourse(courseId) {
    return apiRequest(`/courses/${courseId}/enroll`, 'POST');
}

async function getUserCourses() {
    return apiRequest('/courses/user/enrolled', 'GET');
}

async function updateProgress(courseId, progress) {
    return apiRequest(`/courses/${courseId}/progress`, 'PUT', { progress });
}

// ==========================================
// User APIs
// ==========================================

async function getAllUsers() {
    return apiRequest('/users', 'GET');
}

async function getUserProfile(userId) {
    return apiRequest(`/users/${userId}`, 'GET');
}

async function updateProfile(userId, profileData) {
    return apiRequest(`/users/${userId}`, 'PUT', profileData);
}

async function deleteUser(userId) {
    return apiRequest(`/users/${userId}`, 'DELETE');
}

async function updateUserRole(userId, role) {
    return apiRequest(`/users/${userId}/role`, 'PUT', { role });
}

async function getUserDashboard(userId) {
    return apiRequest(`/users/${userId}/dashboard`, 'GET');
}

// ==========================================
// Utility Functions
// ==========================================

function showError(message) {
    console.error(message);
    alert(message);
}

function showSuccess(message) {
    console.log(message);
    alert(message);
}

function isAuthenticated() {
    return !!getToken();
}

function logout() {
    removeToken();
    removeUser();
    window.location.href = '../index.html';
}
