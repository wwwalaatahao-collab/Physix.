// Home Page JavaScript
document.addEventListener('DOMContentLoaded', () => {
    updateNavBar();
    loadFeaturedCourses();
});

// Update navigation bar based on login status
function updateNavBar() {
    const isLoggedIn = isAuthenticated();
    const loginLink = document.getElementById('loginLink');
    const registerLink = document.getElementById('registerLink');
    const dashboardLink = document.getElementById('dashboardLink');
    const logoutLink = document.getElementById('logoutLink');

    if (isLoggedIn) {
        loginLink.classList.add('hidden');
        registerLink.classList.add('hidden');
        dashboardLink.classList.remove('hidden');
        logoutLink.classList.remove('hidden');

        logoutLink.addEventListener('click', (e) => {
            e.preventDefault();
            logout();
        });
    }
}

// Load and display featured courses
async function loadFeaturedCourses() {
    try {
        const response = await getAllCourses();
        const courses = response.data.slice(0, 6);
        const container = document.getElementById('featuredCourses');

        container.innerHTML = courses.map(course => `
            <div class="course-card" onclick="viewCourseDetails('${course._id}')">
                <div class="course-card-header">
                    <strong>${course.category}</strong>
                </div>
                <div class="course-card-body">
                    <h3 class="course-card-title">${course.title}</h3>
                    <p class="course-card-desc">${course.description}</p>
                    <div class="course-card-meta">
                        <span>${course.level}</span>
                        <span>${course.enrolledStudents} students</span>
                    </div>
                    <div class="course-card-price">
                        $${course.price === 0 ? 'Free' : course.price}
                    </div>
                    <div class="course-card-rating">
                        ${'★'.repeat(Math.round(course.rating))}
                        (${course.rating}/5)
                    </div>
                    <button class="btn btn-primary course-card-btn">View Course</button>
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading featured courses:', error);
        document.getElementById('featuredCourses').innerHTML = '<p>Error loading courses. Please try again later.</p>';
    }
}

// Navigate to course details page
function viewCourseDetails(courseId) {
    window.location.href = `pages/course-details.html?id=${courseId}`;
}
