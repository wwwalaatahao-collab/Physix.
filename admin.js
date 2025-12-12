// Admin Panel JavaScript
document.addEventListener('DOMContentLoaded', () => {
    // Check if user is authenticated and is admin
    if (!isAuthenticated()) {
        alert('Please login first');
        window.location.href = 'login.html';
        return;
    }

    const user = getUser();
    if (user.role !== 'admin') {
        alert('Access denied. Admin only.');
        window.location.href = '../index.html';
        return;
    }

    setupNavbar();
    setupTabs();
    loadAdminData();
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

            // Remove active class from all tabs
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // Add active class to clicked tab
            button.classList.add('active');
            document.getElementById(tabId).classList.add('active');

            // Load content based on tab
            if (tabId === 'users') {
                loadUsersTable();
            } else if (tabId === 'courses') {
                loadCoursesTable();
            }
        });
    });
}

// Load admin data
async function loadAdminData() {
    loadUsersTable();
    loadStatistics();
}

// Load users table
async function loadUsersTable() {
    try {
        const response = await getAllUsers();
        const users = response.data;
        const tbody = document.getElementById('usersTable');

        tbody.innerHTML = users.map(user => `
            <tr>
                <td>${user._id.substring(0, 8)}...</td>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>${user.role}</td>
                <td><span class="role-badge">${user.isActive ? 'Active' : 'Inactive'}</span></td>
                <td>
                    <button class="btn btn-primary action-btn" onclick="openRoleModal('${user._id}', '${user.role}')">
                        Change Role
                    </button>
                    <button class="btn btn-danger action-btn" onclick="deleteUserConfirm('${user._id}', '${user.name}')">
                        Delete
                    </button>
                </td>
            </tr>
        `).join('');

        // Setup search
        const userSearch = document.getElementById('userSearch');
        userSearch.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            const rows = tbody.querySelectorAll('tr');
            rows.forEach(row => {
                const text = row.textContent.toLowerCase();
                row.style.display = text.includes(searchTerm) ? '' : 'none';
            });
        });
    } catch (error) {
        console.error('Error loading users:', error);
        document.getElementById('usersTable').innerHTML = '<tr><td colspan="6">Error loading users</td></tr>';
    }
}

// Load courses table
async function loadCoursesTable() {
    try {
        const response = await getAllCourses();
        const courses = response.data;
        const tbody = document.getElementById('coursesTable');

        tbody.innerHTML = courses.map(course => `
            <tr>
                <td>${course._id.substring(0, 8)}...</td>
                <td>${course.title}</td>
                <td>${course.author.name}</td>
                <td>${course.category}</td>
                <td>${course.enrolledStudents}</td>
                <td><span class="role-badge">${course.isPublished ? 'Published' : 'Draft'}</span></td>
                <td>
                    <button class="btn btn-primary action-btn" onclick="editCourse('${course._id}')">
                        Edit
                    </button>
                    <button class="btn btn-danger action-btn" onclick="deleteCourseConfirm('${course._id}', '${course.title}')">
                        Delete
                    </button>
                </td>
            </tr>
        `).join('');

        // Setup search
        const courseSearch = document.getElementById('courseSearch');
        courseSearch.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            const rows = tbody.querySelectorAll('tr');
            rows.forEach(row => {
                const text = row.textContent.toLowerCase();
                row.style.display = text.includes(searchTerm) ? '' : 'none';
            });
        });
    } catch (error) {
        console.error('Error loading courses:', error);
        document.getElementById('coursesTable').innerHTML = '<tr><td colspan="7">Error loading courses</td></tr>';
    }
}

// Load statistics
async function loadStatistics() {
    try {
        const usersResponse = await getAllUsers();
        const coursesResponse = await getAllCourses();

        const users = usersResponse.data;
        const courses = coursesResponse.data;

        document.getElementById('totalUsers').textContent = users.length;
        document.getElementById('totalCourses').textContent = courses.length;

        // Calculate total enrollments
        const totalEnrollments = courses.reduce((sum, course) => sum + course.enrolledStudents, 0);
        document.getElementById('totalEnrollments').textContent = totalEnrollments;

        // Calculate average rating
        const avgRating = courses.length > 0
            ? (courses.reduce((sum, course) => sum + course.rating, 0) / courses.length).toFixed(1)
            : 0;
        document.getElementById('avgRating').textContent = avgRating + '/5';
    } catch (error) {
        console.error('Error loading statistics:', error);
    }
}

// Open role modal
function openRoleModal(userId, currentRole) {
    const modal = document.getElementById('roleModal');
    const roleSelect = document.getElementById('newRole');
    const form = document.getElementById('roleForm');

    roleSelect.value = currentRole;
    modal.classList.remove('hidden');

    // Remove old listeners
    const newForm = form.cloneNode(true);
    form.parentNode.replaceChild(newForm, form);

    // Add new listener
    newForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        try {
            await updateUserRole(userId, newForm.querySelector('#newRole').value);
            alert('User role updated successfully!');
            modal.classList.add('hidden');
            loadUsersTable();
        } catch (error) {
            alert('Error updating user role: ' + error.message);
        }
    });

    // Close modal button
    const closeBtn = document.getElementById('closeRoleModal');
    closeBtn.onclick = () => modal.classList.add('hidden');
}

// Delete user confirmation
function deleteUserConfirm(userId, userName) {
    if (confirm(`Are you sure you want to delete user "${userName}"?`)) {
        deleteUserAction(userId);
    }
}

// Delete user action
async function deleteUserAction(userId) {
    try {
        await deleteUser(userId);
        alert('User deleted successfully!');
        loadUsersTable();
    } catch (error) {
        alert('Error deleting user: ' + error.message);
    }
}

// Edit course
function editCourse(courseId) {
    alert('Edit functionality can be implemented here.');
}

// Delete course confirmation
function deleteCourseConfirm(courseId, courseTitle) {
    if (confirm(`Are you sure you want to delete course "${courseTitle}"?`)) {
        deleteCourseAction(courseId);
    }
}

// Delete course action
async function deleteCourseAction(courseId) {
    try {
        await deleteCourse(courseId);
        alert('Course deleted successfully!');
        loadCoursesTable();
    } catch (error) {
        alert('Error deleting course: ' + error.message);
    }
}
