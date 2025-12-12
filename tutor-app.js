// ========================================
// LOCAL STORAGE MANAGEMENT
// ========================================

function loadStudentsFromStorage() {
    const stored = localStorage.getItem('tutortrack_students');
    if (stored) {
        return JSON.parse(stored);
    }
    return getDefaultStudents();
}

function saveStudentsToStorage() {
    localStorage.setItem('tutortrack_students', JSON.stringify(students));
}

function getDefaultStudents() {
    return [
    {
        id: 1,
        name: "Emma Johnson",
        grade: "6th Grade",
        projects: [
            {
                id: 1,
                title: "Solar System Model",
                description: "Build a 3D model of the solar system with accurate planet sizes and distances",
                goals: "Understanding planetary science, scale, and measurements",
                status: "in-progress",
                progress: 65,
                notes: "Great progress on research. Working on building the physical model."
            },
            {
                id: 2,
                title: "Creative Writing Portfolio",
                description: "Write and compile 5 short stories with different genres",
                goals: "Develop creative writing skills, narrative structure, and character development",
                status: "in-progress",
                progress: 40,
                notes: "Completed 2 stories. Good character development in both."
            }
        ]
    },
    {
        id: 2,
        name: "Marcus Williams",
        grade: "7th Grade",
        projects: [
            {
                id: 1,
                title: "Local History Documentary",
                description: "Research and create a short video documentary about local historical landmarks",
                goals: "Research skills, video editing, historical analysis",
                status: "in-progress",
                progress: 80,
                notes: "Filming complete. Working on final editing and narration."
            },
            {
                id: 2,
                title: "Math Problem-Solving Journal",
                description: "Solve and document complex math problems with step-by-step explanations",
                goals: "Critical thinking, mathematical reasoning, communication",
                status: "not-started",
                progress: 0,
                notes: ""
            }
        ]
    },
    {
        id: 3,
        name: "Sofia Chen",
        grade: "5th Grade",
        projects: [
            {
                id: 1,
                title: "Community Garden Plan",
                description: "Design a sustainable garden for the local community center",
                goals: "Environmental science, planning, sustainability concepts",
                status: "completed",
                progress: 100,
                notes: "Excellent work! Presented plan to community center board."
            }
        ]
    }
];
}

// Initialize students from storage or use defaults
let students = loadStudentsFromStorage();

// Initialize the dashboard
function initDashboard() {
    loadStudents();
}

// Load and display students
function loadStudents() {
    const studentList = document.getElementById('studentList');
    studentList.innerHTML = '';

    students.forEach(student => {
        const studentCard = createStudentCard(student);
        studentList.appendChild(studentCard);
    });
}

// Create student card element
function createStudentCard(student) {
    const card = document.createElement('div');
    card.className = 'student-card';

    const projectsHtml = student.projects.map(project => {
        const submissionCount = project.submissions ? project.submissions.length : 0;
        const pendingCount = project.submissions ? project.submissions.filter(s => s.status === 'pending').length : 0;

        return `
        <div class="project-item">
            <div class="project-header">
                <span class="project-title">${project.title}</span>
                <span class="status-badge status-${project.status}">${formatStatus(project.status)}</span>
            </div>
            <p style="font-size: 0.9rem; color: #666; margin: 8px 0;">${project.description}</p>
            <div class="progress-container">
                <div class="progress-label">
                    <span>Progress</span>
                    <span>${project.progress}%</span>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${project.progress}%"></div>
                </div>
            </div>
            ${submissionCount > 0 ? `
                <div style="margin-top: 12px; padding: 10px; background: ${pendingCount > 0 ? '#FFF3E0' : '#E8F5E9'}; border-radius: 6px; border-left: 3px solid ${pendingCount > 0 ? '#FF9800' : '#4CAF50'};">
                    <div style="display: flex; align-items: center; gap: 8px; font-size: 0.9rem;">
                        <span class="material-icons" style="font-size: 18px; color: ${pendingCount > 0 ? '#FF9800' : '#4CAF50'};">assignment</span>
                        <strong>${submissionCount} submission${submissionCount !== 1 ? 's' : ''}</strong>
                        ${pendingCount > 0 ? `<span style="color: #F57C00;">(${pendingCount} pending review)</span>` : ''}
                    </div>
                </div>
            ` : ''}
            <div style="display: flex; gap: 8px; margin-top: 8px;">
                <button class="btn-text" onclick="openEditProjectModal(${student.id}, ${project.id})" style="flex: 1;">
                    <span class="material-icons" style="vertical-align: middle; font-size: 16px;">edit</span>
                    Update Progress
                </button>
                ${submissionCount > 0 ? `
                    <button class="btn-secondary" onclick="viewSubmissions(${student.id}, ${project.id})" style="flex: 1; font-size: 0.9rem;">
                        <span class="material-icons" style="vertical-align: middle; font-size: 16px;">folder_open</span>
                        View Submissions
                    </button>
                ` : ''}
            </div>
        </div>
    `;
    }).join('');

    card.innerHTML = `
        <div class="student-header">
            <div>
                <div class="student-name">${student.name}</div>
                <div style="color: #666; font-size: 0.9rem;">${student.grade}</div>
            </div>
            <div class="project-count">${student.projects.length} Project${student.projects.length !== 1 ? 's' : ''}</div>
        </div>
        <div class="project-list">
            ${projectsHtml}
        </div>
        <button class="btn-secondary" onclick="openAddProjectModal(${student.id})" style="margin-top: 16px; width: 100%;">
            <span class="material-icons" style="vertical-align: middle; font-size: 18px;">add</span>
            Add Project
        </button>
    `;

    return card;
}

// Format status for display
function formatStatus(status) {
    return status.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}

// Modal functions
function openAddStudentModal() {
    document.getElementById('addStudentModal').classList.add('active');
}

function closeAddStudentModal() {
    document.getElementById('addStudentModal').classList.remove('active');
    document.getElementById('addStudentForm').reset();
}

function openAddProjectModal(studentId) {
    document.getElementById('projectStudentId').value = studentId;
    document.getElementById('addProjectModal').classList.add('active');
}

function closeAddProjectModal() {
    document.getElementById('addProjectModal').classList.remove('active');
    document.getElementById('addProjectForm').reset();
}

function openEditProjectModal(studentId, projectId) {
    const student = students.find(s => s.id === studentId);
    const project = student.projects.find(p => p.id === projectId);

    document.getElementById('editStudentId').value = studentId;
    document.getElementById('editProjectId').value = projectId;
    document.getElementById('editProjectTitle').value = project.title;
    document.getElementById('editProjectDescription').value = project.description;
    document.getElementById('editProjectStatus').value = project.status;
    document.getElementById('editProjectProgress').value = project.progress;
    document.getElementById('progressValue').textContent = project.progress + '%';
    document.getElementById('editProjectNotes').value = project.notes || '';

    document.getElementById('editProjectModal').classList.add('active');
}

function closeEditProjectModal() {
    document.getElementById('editProjectModal').classList.remove('active');
    document.getElementById('editProjectForm').reset();
}

// Form handlers
document.getElementById('addStudentForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const newStudent = {
        id: students.length > 0 ? Math.max(...students.map(s => s.id)) + 1 : 1,
        name: document.getElementById('studentName').value,
        grade: document.getElementById('studentGrade').value || 'Not specified',
        projects: []
    };

    students.push(newStudent);
    saveStudentsToStorage();
    loadStudents();
    closeAddStudentModal();
});

document.getElementById('addProjectForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const studentId = parseInt(document.getElementById('projectStudentId').value);
    const student = students.find(s => s.id === studentId);

    const newProject = {
        id: student.projects.length > 0 ? Math.max(...student.projects.map(p => p.id)) + 1 : 1,
        title: document.getElementById('projectTitle').value,
        description: document.getElementById('projectDescription').value,
        goals: document.getElementById('projectGoals').value,
        status: 'not-started',
        progress: 0,
        notes: ''
    };

    student.projects.push(newProject);
    saveStudentsToStorage();
    loadStudents();
    closeAddProjectModal();
});

document.getElementById('editProjectForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const studentId = parseInt(document.getElementById('editStudentId').value);
    const projectId = parseInt(document.getElementById('editProjectId').value);

    const student = students.find(s => s.id === studentId);
    const project = student.projects.find(p => p.id === projectId);

    project.title = document.getElementById('editProjectTitle').value;
    project.description = document.getElementById('editProjectDescription').value;
    project.status = document.getElementById('editProjectStatus').value;
    project.progress = parseInt(document.getElementById('editProjectProgress').value);
    project.notes = document.getElementById('editProjectNotes').value;

    saveStudentsToStorage();
    loadStudents();
    closeEditProjectModal();
});

// Navigation
function navigateTo(page) {
    window.location.href = page;
}

// View student submissions
function viewSubmissions(studentId, projectId) {
    const student = students.find(s => s.id === studentId);
    const project = student.projects.find(p => p.id === projectId);

    if (!project.submissions || project.submissions.length === 0) {
        alert('No submissions yet for this project.');
        return;
    }

    // Create a simple modal display
    const submissionsHtml = `
        <div style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); z-index: 2000; display: flex; align-items: center; justify-content: center;" onclick="this.remove()">
            <div style="background: white; padding: 32px; border-radius: 16px; max-width: 700px; width: 90%; max-height: 90vh; overflow-y: auto;" onclick="event.stopPropagation()">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
                    <div>
                        <h3 style="margin: 0; color: var(--primary);">Submissions for ${project.title}</h3>
                        <p style="margin: 4px 0 0 0; color: #666;">Student: ${student.name}</p>
                    </div>
                    <button onclick="this.closest('div[style*=fixed]').remove()" style="background: none; border: none; cursor: pointer; color: #666;">
                        <span class="material-icons" style="font-size: 28px;">close</span>
                    </button>
                </div>
                ${project.submissions.map((sub, index) => `
                    <div style="background: #F5F5F5; padding: 20px; border-radius: 12px; margin-bottom: 16px; border-left: 4px solid ${getSubmissionStatusColor(sub.status)};">
                        <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 12px;">
                            <div style="display: flex; align-items: center; gap: 12px;">
                                <span class="material-icons" style="color: var(--primary); font-size: 32px;">${getFileIcon(sub.fileName)}</span>
                                <div>
                                    <strong style="font-size: 1.1rem;">${sub.fileName}</strong>
                                    <div style="font-size: 0.85rem; color: #666; margin-top: 4px;">
                                        Uploaded: ${new Date(sub.uploadedAt).toLocaleString()}
                                    </div>
                                </div>
                            </div>
                            <select onchange="updateSubmissionStatus(${studentId}, ${projectId}, ${sub.id}, this.value)" style="padding: 6px 12px; border-radius: 6px; border: 1px solid #ddd; background: white;">
                                <option value="pending" ${sub.status === 'pending' ? 'selected' : ''}>Pending</option>
                                <option value="reviewed" ${sub.status === 'reviewed' ? 'selected' : ''}>Reviewed</option>
                                <option value="approved" ${sub.status === 'approved' ? 'selected' : ''}>Approved</option>
                            </select>
                        </div>
                        ${sub.notes ? `
                            <div style="margin-bottom: 12px; padding: 12px; background: white; border-radius: 6px;">
                                <strong style="font-size: 0.9rem; color: #555;">Student's notes:</strong>
                                <p style="margin: 4px 0 0 0; color: #666;">${sub.notes}</p>
                            </div>
                        ` : ''}
                        <div style="margin-top: 12px;">
                            <label style="display: block; font-weight: 500; margin-bottom: 8px; color: #333;">Your Feedback:</label>
                            <textarea id="feedback_${sub.id}" style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 6px; font-family: 'Roboto', sans-serif; min-height: 80px;" placeholder="Add feedback for the student...">${sub.tutorFeedback || ''}</textarea>
                            <button onclick="saveFeedback(${studentId}, ${projectId}, ${sub.id})" style="margin-top: 8px; background: var(--primary); color: white; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer; font-weight: 500;">
                                Save Feedback
                            </button>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', submissionsHtml);
}

function getFileIcon(fileName) {
    const ext = fileName.split('.').pop().toLowerCase();
    const iconMap = {
        'pdf': 'picture_as_pdf',
        'doc': 'description',
        'docx': 'description',
        'txt': 'description',
        'jpg': 'image',
        'jpeg': 'image',
        'png': 'image',
        'zip': 'folder_zip'
    };
    return iconMap[ext] || 'insert_drive_file';
}

function getSubmissionStatusColor(status) {
    const colorMap = {
        'pending': '#FFC107',
        'reviewed': '#2196F3',
        'approved': '#4CAF50'
    };
    return colorMap[status] || '#9E9E9E';
}

function updateSubmissionStatus(studentId, projectId, submissionId, newStatus) {
    const student = students.find(s => s.id === studentId);
    const project = student.projects.find(p => p.id === projectId);
    const submission = project.submissions.find(s => s.id === submissionId);

    submission.status = newStatus;
    saveStudentsToStorage();
    loadStudents();
}

function saveFeedback(studentId, projectId, submissionId) {
    const student = students.find(s => s.id === studentId);
    const project = student.projects.find(p => p.id === projectId);
    const submission = project.submissions.find(s => s.id === submissionId);

    const feedback = document.getElementById(`feedback_${submissionId}`).value;
    submission.tutorFeedback = feedback;

    saveStudentsToStorage();
    alert('Feedback saved successfully!');
}

// Initialize on load
document.addEventListener('DOMContentLoaded', initDashboard);
