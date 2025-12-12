// Course Details Page JavaScript
document.addEventListener('DOMContentLoaded', () => {
    updateNavBar();
    loadCourseDetails();
});

// Update navigation bar based on login status
function updateNavBar() {
    const isLoggedIn = isAuthenticated();
    const dashboardLink = document.getElementById('dashboardLink');
    const logoutLink = document.getElementById('logoutLink');

    if (isLoggedIn) {
        dashboardLink.classList.remove('hidden');
        logoutLink.classList.remove('hidden');

        logoutLink.addEventListener('click', (e) => {
            e.preventDefault();
            logout();
        });
    }
}

// Get course ID from URL
function getCourseIdFromURL() {
    const params = new URLSearchParams(window.location.search);
    return params.get('id');
}

// Load course details
async function loadCourseDetails() {
    const courseId = getCourseIdFromURL();

    if (!courseId) {
        document.getElementById('courseDetails').innerHTML = '<p>Course not found</p>';
        return;
    }

    try {
        const response = await getCourse(courseId);
        const course = response.data;

        // Update page title
        document.title = `${course.title} - EduLearn`;

        // Display course information
        document.getElementById('courseTitle').textContent = course.title;
        document.getElementById('courseDescription').textContent = course.description;
        document.getElementById('courseCategory').textContent = course.category;
        document.getElementById('courseLevel').textContent = course.level;
        document.getElementById('courseDuration').textContent = course.duration + ' minutes';
        document.getElementById('coursePrice').textContent = course.price === 0 ? 'Free' : '$' + course.price;

        // Display lessons
        const lessonsList = document.getElementById('lessonsList');
        if (course.content && course.content.length > 0) {
            lessonsList.innerHTML = course.content.map((lesson, index) => `
                <div class="lesson-item">
                    <h4>Lesson ${index + 1}: ${lesson.title}</h4>
                    <p>${lesson.text || 'No description'}</p>
                    <span class="lesson-duration">Duration: ${lesson.duration} minutes</span>
                </div>
            `).join('');
        } else {
            lessonsList.innerHTML = '<p>No lessons available yet</p>';
        }

        // Display instructor info
        if (course.author) {
            const instructorCard = document.getElementById('instructorCard');
            instructorCard.innerHTML = `
                <div class="instructor-card">
                    <div class="instructor-avatar">
                        ${course.author.name.charAt(0).toUpperCase()}
                    </div>
                    <div class="instructor-details">
                        <h4>${course.author.name}</h4>
                        <p>${course.author.email}</p>
                        <p>Course Author</p>
                    </div>
                </div>
            `;
        }

        // Setup enroll button
        setupEnrollButton(courseId);
    } catch (error) {
        console.error('Error loading course details:', error);
        document.getElementById('courseDetails').innerHTML = '<p>Error loading course. Please try again later.</p>';
    }
}

// Setup enroll button
function setupEnrollButton(courseId) {
    const enrollBtn = document.getElementById('enrollBtn');

    enrollBtn.addEventListener('click', async () => {
        if (!isAuthenticated()) {
            alert('Please login to enroll in a course');
            window.location.href = 'login.html';
            return;
        }

        try {
            await enrollCourse(courseId);
            alert('Successfully enrolled in course!');
            enrollBtn.disabled = true;
            enrollBtn.textContent = 'Already Enrolled';
        } catch (error) {
            if (error.message.includes('already enrolled')) {
                enrollBtn.disabled = true;
                enrollBtn.textContent = 'Already Enrolled';
            } else {
                alert('Error enrolling in course: ' + error.message);
            }
        }
    });
}
