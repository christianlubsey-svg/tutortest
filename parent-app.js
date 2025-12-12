// Load from storage (shared with tutor and student apps)
function loadStudentsFromStorage() {
    const stored = localStorage.getItem('tutortrack_students');
    if (stored) {
        return JSON.parse(stored);
    }
    return getDefaultStudents();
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
                notes: "Great progress on research. Working on building the physical model.",
                startDate: "2025-11-15",
                lastUpdate: "2025-12-05"
            },
            {
                id: 2,
                title: "Creative Writing Portfolio",
                description: "Write and compile 5 short stories with different genres",
                goals: "Develop creative writing skills, narrative structure, and character development",
                status: "in-progress",
                progress: 40,
                notes: "Completed 2 stories. Good character development in both.",
                startDate: "2025-11-01",
                lastUpdate: "2025-11-28"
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
                notes: "Filming complete. Working on final editing and narration.",
                startDate: "2025-10-20",
                lastUpdate: "2025-12-08"
            },
            {
                id: 2,
                title: "Math Problem-Solving Journal",
                description: "Solve and document complex math problems with step-by-step explanations",
                goals: "Critical thinking, mathematical reasoning, communication",
                status: "not-started",
                progress: 0,
                notes: "",
                startDate: "2025-12-01",
                lastUpdate: "2025-12-01"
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
                notes: "Excellent work! Presented plan to community center board.",
                startDate: "2025-10-01",
                lastUpdate: "2025-11-20"
            }
        ]
    }
];
}

// Initialize students from storage
let students = loadStudentsFromStorage();
let currentStudent = null;
let currentFilter = 'all';

// Initialize
function initDashboard() {
    populateStudentSelector();
    document.getElementById('studentSelector').addEventListener('change', handleStudentSelect);
}

// Populate student selector
function populateStudentSelector() {
    const selector = document.getElementById('studentSelector');
    students.forEach(student => {
        const option = document.createElement('option');
        option.value = student.id;
        option.textContent = student.name;
        selector.appendChild(option);
    });
}

// Handle student selection
function handleStudentSelect(e) {
    const studentId = parseInt(e.target.value);
    if (studentId) {
        currentStudent = students.find(s => s.id === studentId);
        displayStudentDashboard();
    } else {
        hideStudentDashboard();
    }
}

// Display student dashboard
function displayStudentDashboard() {
    document.getElementById('studentInfoSection').style.display = 'block';
    document.getElementById('timelineSection').style.display = 'block';
    document.getElementById('projectsSection').style.display = 'block';

    updateStudentInfo();
    updateTimeline();
    loadProjects();
}

// Hide student dashboard
function hideStudentDashboard() {
    document.getElementById('studentInfoSection').style.display = 'none';
    document.getElementById('timelineSection').style.display = 'none';
    document.getElementById('projectsSection').style.display = 'none';
}

// Update student info
function updateStudentInfo() {
    const initial = currentStudent.name.charAt(0);
    document.getElementById('studentInitial').textContent = initial;
    document.getElementById('studentName').textContent = currentStudent.name;
    document.getElementById('studentGrade').textContent = currentStudent.grade;

    const total = currentStudent.projects.length;
    const active = currentStudent.projects.filter(p => p.status === 'in-progress').length;
    const completed = currentStudent.projects.filter(p => p.status === 'completed').length;
    const avgProgress = total > 0
        ? Math.round(currentStudent.projects.reduce((sum, p) => sum + p.progress, 0) / total)
        : 0;

    document.getElementById('totalProjects').textContent = total;
    document.getElementById('activeProjects').textContent = active;
    document.getElementById('completedProjects').textContent = completed;
    document.getElementById('avgProgress').textContent = avgProgress + '%';
}

// Update timeline
function updateTimeline() {
    const timeline = document.getElementById('projectTimeline');
    timeline.innerHTML = '';

    if (currentStudent.projects.length === 0) {
        timeline.innerHTML = '<p style="color: #666; text-align: center; padding: 20px;">No projects assigned yet.</p>';
        return;
    }

    // Sort projects by last update
    const sortedProjects = [...currentStudent.projects].sort((a, b) =>
        new Date(b.lastUpdate) - new Date(a.lastUpdate)
    );

    sortedProjects.forEach((project, index) => {
        const timelineItem = document.createElement('div');
        timelineItem.style.cssText = 'display: flex; gap: 16px; margin-bottom: 20px; position: relative;';

        const connector = index < sortedProjects.length - 1
            ? '<div style="position: absolute; left: 19px; top: 48px; width: 2px; height: calc(100% + 20px); background: #E0E0E0;"></div>'
            : '';

        timelineItem.innerHTML = `
            ${connector}
            <div style="min-width: 40px; height: 40px; border-radius: 50%; background: ${getStatusColor(project.status)}; display: flex; align-items: center; justify-content: center; color: white; font-weight: 500; z-index: 1;">
                ${project.progress}%
            </div>
            <div style="flex: 1; background: white; padding: 16px; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
                <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 8px;">
                    <div>
                        <div style="font-weight: 500; color: var(--on-surface); margin-bottom: 4px;">${project.title}</div>
                        <div style="font-size: 0.85rem; color: #666;">Last updated: ${formatDate(project.lastUpdate)}</div>
                    </div>
                    <span class="status-badge status-${project.status}">${formatStatus(project.status)}</span>
                </div>
                ${project.notes ? `
                    <div style="margin-top: 8px; padding: 10px; background: #F0F7FF; border-radius: 6px; font-size: 0.9rem; color: #555;">
                        <strong style="color: var(--primary);">Tutor Notes:</strong> ${project.notes}
                    </div>
                ` : ''}
                <div style="margin-top: 12px;">
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${project.progress}%"></div>
                    </div>
                </div>
            </div>
        `;

        timeline.appendChild(timelineItem);
    });
}

// Get status color
function getStatusColor(status) {
    const colors = {
        'not-started': '#9E9E9E',
        'in-progress': '#FFC107',
        'completed': '#4CAF50'
    };
    return colors[status] || '#9E9E9E';
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

// Filter projects
function filterProjects(filter) {
    currentFilter = filter;

    // Update button styles
    document.getElementById('filterAll').style.color = filter === 'all' ? 'var(--primary)' : '#666';
    document.getElementById('filterInProgress').style.color = filter === 'in-progress' ? 'var(--primary)' : '#666';
    document.getElementById('filterCompleted').style.color = filter === 'completed' ? 'var(--primary)' : '#666';

    loadProjects();
}

// Load and display projects
function loadProjects() {
    const projectsList = document.getElementById('projectsList');
    projectsList.innerHTML = '';

    let filteredProjects = currentStudent.projects;
    if (currentFilter !== 'all') {
        filteredProjects = currentStudent.projects.filter(p => p.status === currentFilter);
    }

    if (filteredProjects.length === 0) {
        projectsList.innerHTML = '<p style="color: #666; text-align: center; padding: 20px;">No projects match this filter.</p>';
        return;
    }

    filteredProjects.forEach(project => {
        const projectCard = createProjectCard(project);
        projectsList.appendChild(projectCard);
    });
}

// Create project card
function createProjectCard(project) {
    const card = document.createElement('div');
    card.className = 'project-item';
    card.style.cursor = 'pointer';
    card.onclick = () => openProjectDetail(project);

    const statusClass = `status-${project.status}`;
    const statusText = formatStatus(project.status);

    card.innerHTML = `
        <div class="project-header">
            <span class="project-title">${project.title}</span>
            <span class="status-badge ${statusClass}">${statusText}</span>
        </div>
        <p style="font-size: 0.9rem; color: #666; margin: 8px 0;">${project.description}</p>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin: 12px 0; font-size: 0.85rem;">
            <div>
                <span style="color: #999;">Started:</span>
                <span style="color: #555; font-weight: 500;"> ${formatDate(project.startDate)}</span>
            </div>
            <div>
                <span style="color: #999;">Updated:</span>
                <span style="color: #555; font-weight: 500;"> ${formatDate(project.lastUpdate)}</span>
            </div>
        </div>
        <div class="progress-container">
            <div class="progress-label">
                <span>Progress</span>
                <span>${project.progress}%</span>
            </div>
            <div class="progress-bar">
                <div class="progress-fill" style="width: ${project.progress}%"></div>
            </div>
        </div>
        ${project.notes ? `
            <div style="margin-top: 12px; padding: 12px; background: #F0F7FF; border-radius: 8px; border-left: 3px solid var(--primary);">
                <div style="font-size: 0.85rem; font-weight: 500; color: var(--primary); margin-bottom: 4px;">
                    <span class="material-icons" style="vertical-align: middle; font-size: 16px;">feedback</span>
                    Recent Feedback
                </div>
                <div style="font-size: 0.9rem; color: #555;">${project.notes}</div>
            </div>
        ` : ''}
    `;

    return card;
}

// Open project detail modal
function openProjectDetail(project) {
    document.getElementById('detailTitle').textContent = project.title;

    const content = document.getElementById('projectDetailContent');
    content.innerHTML = `
        <div style="margin-bottom: 20px;">
            <h4 style="color: var(--primary); margin-bottom: 8px;">Project Overview</h4>
            <p style="color: #555;">${project.description}</p>
        </div>
        <div style="margin-bottom: 20px;">
            <h4 style="color: var(--primary); margin-bottom: 8px;">Learning Goals</h4>
            <p style="color: #555;">${project.goals || 'No learning goals specified'}</p>
        </div>
        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; margin-bottom: 20px;">
            <div>
                <h4 style="color: var(--primary); margin-bottom: 8px;">Status</h4>
                <span class="status-badge status-${project.status}">${formatStatus(project.status)}</span>
            </div>
            <div>
                <h4 style="color: var(--primary); margin-bottom: 8px;">Progress</h4>
                <div style="font-size: 1.5rem; font-weight: 500; color: var(--secondary);">${project.progress}%</div>
            </div>
        </div>
        <div style="margin-bottom: 20px;">
            <h4 style="color: var(--primary); margin-bottom: 8px;">Timeline</h4>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
                <div style="background: #F5F5F5; padding: 12px; border-radius: 8px;">
                    <div style="font-size: 0.85rem; color: #666;">Started</div>
                    <div style="font-weight: 500;">${formatDate(project.startDate)}</div>
                </div>
                <div style="background: #F5F5F5; padding: 12px; border-radius: 8px;">
                    <div style="font-size: 0.85rem; color: #666;">Last Update</div>
                    <div style="font-weight: 500;">${formatDate(project.lastUpdate)}</div>
                </div>
            </div>
        </div>
        <div style="margin-bottom: 20px;">
            <h4 style="color: var(--primary); margin-bottom: 8px;">Progress Visualization</h4>
            <div class="progress-container">
                <div class="progress-bar" style="height: 12px;">
                    <div class="progress-fill" style="width: ${project.progress}%"></div>
                </div>
            </div>
        </div>
        ${project.notes ? `
            <div style="margin-bottom: 20px;">
                <h4 style="color: var(--primary); margin-bottom: 8px;">Tutor Feedback</h4>
                <div style="padding: 16px; background: #F0F7FF; border-radius: 8px; border-left: 4px solid var(--primary);">
                    <p style="color: #555;">${project.notes}</p>
                </div>
            </div>
        ` : ''}
    `;

    document.getElementById('projectDetailModal').classList.add('active');
}

// Close project detail modal
function closeProjectDetail() {
    document.getElementById('projectDetailModal').classList.remove('active');
}

// Format status
function formatStatus(status) {
    return status.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}

// Navigation
function navigateTo(page) {
    window.location.href = page;
}

// Initialize on load
document.addEventListener('DOMContentLoaded', initDashboard);
