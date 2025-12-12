// Profile Page JavaScript
document.addEventListener('DOMContentLoaded', () => {
    // Check if user is authenticated
    if (!isAuthenticated()) {
        alert('Please login first');
        window.location.href = 'login.html';
        return;
    }

    setupNavbar();
    loadUserProfile();
    setupEditModal();
});

// Setup navbar
function setupNavbar() {
    const logoutLink = document.getElementById('logoutLink');
    logoutLink.addEventListener('click', (e) => {
        e.preventDefault();
        logout();
    });
}

// Load user profile
async function loadUserProfile() {
    try {
        const user = getUser();
        const response = await getUserProfile(user.id);
        const userData = response.data;

        // Update profile information
        const firstName = userData.name.split(' ')[0];
        document.getElementById('avatar').textContent = firstName.charAt(0).toUpperCase();
        document.getElementById('userName').textContent = userData.name;
        document.getElementById('userEmail').textContent = userData.email;
        document.getElementById('userBio').textContent = userData.bio || 'No bio added yet';

        // Update role badge
        const roleBadge = document.getElementById('userRole');
        roleBadge.textContent = userData.role.charAt(0).toUpperCase() + userData.role.slice(1);
        roleBadge.className = `role-badge role-${userData.role}`;

        // Update statistics
        document.getElementById('statsEnrolled').textContent = userData.enrolledCourses.length;
        document.getElementById('statsCertificates').textContent = userData.enrolledCourses.filter(c => c.progress === 100).length;
        
        // Calculate total hours (mock data - 1 hour per 100% progress)
        const totalHours = userData.enrolledCourses.reduce((sum, course) => sum + (course.progress / 100), 0);
        document.getElementById('statsHours').textContent = Math.round(totalHours);

        // Load user's courses
        loadUserCourses(userData.enrolledCourses);

        // Setup edit button
        setupEditButton(userData);
    } catch (error) {
        console.error('Error loading user profile:', error);
    }
}

// Load user's courses
function loadUserCourses(enrolledCourses) {
    const coursesList = document.getElementById('userCoursesList');

    if (enrolledCourses.length === 0) {
        coursesList.innerHTML = '<p>No courses enrolled yet. <a href="courses.html">Browse courses</a></p>';
        return;
    }

    coursesList.innerHTML = enrolledCourses.map(enrollment => `
        <div class="course-item">
            <h3>${enrollment.courseId.title}</h3>
            <div class="progress-bar">
                <div class="progress-fill" style="width: ${enrollment.progress}%"></div>
            </div>
            <p>${enrollment.progress}% Complete</p>
        </div>
    `).join('');
}

// Setup edit button
function setupEditButton(userData) {
    const editBtn = document.getElementById('editBtn');

    editBtn.addEventListener('click', () => {
        document.getElementById('editName').value = userData.name;
        document.getElementById('editBio').value = userData.bio || '';
        document.getElementById('editModal').classList.remove('hidden');
    });
}

// Setup edit modal
function setupEditModal() {
    const modal = document.getElementById('editModal');
    const closeBtn = document.getElementById('closeEditModal');
    const editForm = document.getElementById('editForm');

    closeBtn.addEventListener('click', () => {
        modal.classList.add('hidden');
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.add('hidden');
        }
    });

    editForm.addEventListener('submit', updateUserProfile);
}

// Update user profile
async function updateUserProfile(e) {
    e.preventDefault();

    try {
        const user = getUser();
        const name = document.getElementById('editName').value.trim();
        const bio = document.getElementById('editBio').value.trim();

        if (name.length < 3) {
            showEditError('Name must be at least 3 characters');
            return;
        }

        await updateProfile(user.id, { name, bio });

        // Update stored user data
        user.name = name;
        user.bio = bio;
        setUser(user);

        alert('Profile updated successfully!');
        document.getElementById('editModal').classList.add('hidden');

        // Reload profile
        loadUserProfile();
    } catch (error) {
        showEditError(error.message);
    }
}

// Show edit form error
function showEditError(message) {
    const errorElement = document.getElementById('editError');
    errorElement.textContent = message;
}
