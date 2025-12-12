// Dashboard Page JavaScript
document.addEventListener('DOMContentLoaded', () => {
    // Check if user is authenticated
    if (!isAuthenticated()) {
        alert('Please login first');
        window.location.href = 'login.html';
        return;
    }

    setupNavbar();
    loadDashboard();
    setupTabs();
});

// Setup navbar
function setupNavbar() {
    const logoutLink = document.getElementById('logoutLink');
    logoutLink.addEventListener('click', (e) => {
        e.preventDefault();
        logout();
    });
}

// Setup tab switching
function setupTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabId = button.getAttribute('data-tab');

            // Remove active class from all tabs and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // Add active class to clicked tab and corresponding content
            button.classList.add('active');
            document.getElementById(tabId).classList.add('active');

            // Load content based on tab
            if (tabId === 'enrolled') {
                loadEnrolledCourses();
            } else if (tabId === 'profile') {
                loadProfileData();
            }
        });
    });
}

// Load dashboard data
async function loadDashboard() {
    try {
        const user = getUser();
        const response = await getUserDashboard(user.id);
        const userData = response.data;

        // Update overview statistics
        const enrolledCount = userData.enrolledCount || 0;
        document.getElementById('enrolledCount').textContent = enrolledCount;

        // Calculate completed count (mock - can be real data)
        const completedCount = userData.user.enrolledCourses.filter(c => c.progress === 100).length;
        document.getElementById('completedCount').textContent = completedCount;

        // Calculate average progress
        const avgProgress = enrolledCount > 0
            ? Math.round(userData.user.enrolledCourses.reduce((sum, c) => sum + c.progress, 0) / enrolledCount)
            : 0;
        document.getElementById('avgProgress').textContent = avgProgress + '%';

        // Mock streak data
        document.getElementById('streak').textContent = '0 days';

        // Load continue learning courses
        loadContinueLearning(userData.user.enrolledCourses);
    } catch (error) {
        console.error('Error loading dashboard:', error);
    }
}

// Load continue learning section
function loadContinueLearning(enrolledCourses) {
    const continueList = document.getElementById('continueList');

    // Get courses with progress < 100%
    const inProgressCourses = enrolledCourses.filter(course => course.progress < 100).slice(0, 3);

    if (inProgressCourses.length === 0) {
        continueList.innerHTML = '<p>No courses in progress. Start a new course!</p>';
        return;
    }

    continueList.innerHTML = inProgressCourses.map(enrollment => `
        <div class="course-item">
            <h3>${enrollment.courseId.title}</h3>
            <div class="progress-bar">
                <div class="progress-fill" style="width: ${enrollment.progress}%"></div>
            </div>
            <p>${enrollment.progress}% complete</p>
            <button class="btn btn-primary" onclick="viewCourse('${enrollment.courseId._id}')">
                Continue Learning
            </button>
        </div>
    `).join('');
}

// Load enrolled courses
async function loadEnrolledCourses() {
    try {
        const user = getUser();
        const response = await getUserDashboard(user.id);
        const enrolledCourses = response.data.user.enrolledCourses;

        const container = document.getElementById('enrolledCourses');

        if (enrolledCourses.length === 0) {
            container.innerHTML = '<p>You are not enrolled in any courses yet.</p>';
            return;
        }

        container.innerHTML = enrolledCourses.map(enrollment => `
            <div class="course-card">
                <div class="course-card-header">
                    <strong>${enrollment.courseId.category}</strong>
                </div>
                <div class="course-card-body">
                    <h3 class="course-card-title">${enrollment.courseId.title}</h3>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${enrollment.progress}%"></div>
                    </div>
                    <p>${enrollment.progress}% Complete</p>
                    <button class="btn btn-primary course-card-btn" onclick="viewCourse('${enrollment.courseId._id}')">
                        ${enrollment.progress === 100 ? 'Review Course' : 'Continue'}
                    </button>
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading enrolled courses:', error);
        document.getElementById('enrolledCourses').innerHTML = '<p>Error loading courses.</p>';
    }
}

// Load profile data
async function loadProfileData() {
    try {
        const user = getUser();

        document.getElementById('profileName').textContent = user.name;
        document.getElementById('profileEmail').textContent = user.email;
        document.getElementById('profileRole').textContent = user.role.toUpperCase();
        document.getElementById('profileNameInput').value = user.name;
        document.getElementById('profileBio').value = user.bio || '';

        // Setup profile update form
        const profileForm = document.getElementById('profileForm');
        profileForm.addEventListener('submit', updateProfileData);
    } catch (error) {
        console.error('Error loading profile data:', error);
    }
}

// Update profile data
async function updateProfileData(e) {
    e.preventDefault();

    try {
        const user = getUser();
        const name = document.getElementById('profileNameInput').value.trim();
        const bio = document.getElementById('profileBio').value.trim();

        if (name.length < 3) {
            alert('Name must be at least 3 characters');
            return;
        }

        await updateProfile(user.id, { name, bio });

        // Update stored user data
        user.name = name;
        user.bio = bio;
        setUser(user);

        alert('Profile updated successfully!');
        document.getElementById('profileName').textContent = name;
    } catch (error) {
        alert('Error updating profile: ' + error.message);
    }
}

// Navigate to course
function viewCourse(courseId) {
    window.location.href = `course-details.html?id=${courseId}`;
}
