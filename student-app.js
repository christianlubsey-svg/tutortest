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
let currentStudent = null;

// Initialize
function initDashboard() {
    populateStudentSelector();
    document.getElementById('studentSelector').addEventListener('change', handleStudentSelect);

    // Setup file input preview
    document.getElementById('assignmentFile').addEventListener('change', handleFileSelect);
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
    document.getElementById('welcomeSection').style.display = 'block';
    document.getElementById('overviewSection').style.display = 'block';
    document.getElementById('projectsSection').style.display = 'block';
    document.getElementById('flashcardsSection').style.display = 'block';
    document.getElementById('helpButton').style.display = 'flex';

    document.getElementById('studentName').textContent = currentStudent.name;

    updateOverview();
    loadProjects();
    loadFlashcards();
    populateFlashcardProjectDropdown();
}

// Hide student dashboard
function hideStudentDashboard() {
    document.getElementById('welcomeSection').style.display = 'none';
    document.getElementById('overviewSection').style.display = 'none';
    document.getElementById('projectsSection').style.display = 'none';
    document.getElementById('flashcardsSection').style.display = 'none';
    document.getElementById('helpButton').style.display = 'none';
}

// Update overview statistics
function updateOverview() {
    const total = currentStudent.projects.length;
    const inProgress = currentStudent.projects.filter(p => p.status === 'in-progress').length;
    const completed = currentStudent.projects.filter(p => p.status === 'completed').length;

    document.getElementById('totalProjects').textContent = total;
    document.getElementById('inProgressProjects').textContent = inProgress;
    document.getElementById('completedProjects').textContent = completed;
}

// Load and display projects
function loadProjects() {
    const projectsList = document.getElementById('projectsList');
    projectsList.innerHTML = '';

    if (currentStudent.projects.length === 0) {
        projectsList.innerHTML = '<p style="color: #666; text-align: center; padding: 20px;">No projects assigned yet.</p>';
        return;
    }

    currentStudent.projects.forEach(project => {
        const projectCard = createProjectCard(project);
        projectsList.appendChild(projectCard);
    });
}

// Create project card
function createProjectCard(project) {
    const card = document.createElement('div');
    card.className = 'project-item';

    const statusClass = `status-${project.status}`;
    const statusText = formatStatus(project.status);
    const submissionCount = project.submissions ? project.submissions.length : 0;

    card.innerHTML = `
        <div class="project-header" onclick="openProjectDetail(${JSON.stringify(project).replace(/"/g, '&quot;')})" style="cursor: pointer;">
            <span class="project-title">${project.title}</span>
            <span class="status-badge ${statusClass}">${statusText}</span>
        </div>
        <p style="font-size: 0.9rem; color: #666; margin: 8px 0;" onclick="openProjectDetail(${JSON.stringify(project).replace(/"/g, '&quot;')})" style="cursor: pointer;">${project.description}</p>
        <div class="progress-container" onclick="openProjectDetail(${JSON.stringify(project).replace(/"/g, '&quot;')})" style="cursor: pointer;">
            <div class="progress-label">
                <span>Your Progress</span>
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
                    Tutor Feedback
                </div>
                <div style="font-size: 0.9rem; color: #555;">${project.notes}</div>
            </div>
        ` : ''}
        <div style="display: flex; gap: 8px; margin-top: 12px;">
            <button class="btn-primary" onclick="event.stopPropagation(); openUploadModal(${project.id})" style="flex: 1; font-size: 0.9rem; padding: 10px;">
                <span class="material-icons" style="vertical-align: middle; font-size: 16px;">upload</span>
                Upload Work
            </button>
            <button class="btn-text" onclick="event.stopPropagation(); openViewSubmissionsModal(${project.id})" style="flex: 1;">
                <span class="material-icons" style="vertical-align: middle; font-size: 16px;">folder</span>
                Submissions (${submissionCount})
            </button>
        </div>
    `;

    return card;
}

// Open project detail modal
function openProjectDetail(project) {
    document.getElementById('detailTitle').textContent = project.title;

    const content = document.getElementById('projectDetailContent');
    content.innerHTML = `
        <div style="margin-bottom: 20px;">
            <h4 style="color: var(--primary); margin-bottom: 8px;">Description</h4>
            <p style="color: #555;">${project.description}</p>
        </div>
        <div style="margin-bottom: 20px;">
            <h4 style="color: var(--primary); margin-bottom: 8px;">Learning Goals</h4>
            <p style="color: #555;">${project.goals || 'No learning goals specified'}</p>
        </div>
        <div style="margin-bottom: 20px;">
            <h4 style="color: var(--primary); margin-bottom: 8px;">Current Status</h4>
            <span class="status-badge status-${project.status}">${formatStatus(project.status)}</span>
        </div>
        <div style="margin-bottom: 20px;">
            <h4 style="color: var(--primary); margin-bottom: 8px;">Progress</h4>
            <div class="progress-container">
                <div class="progress-label">
                    <span>Completion</span>
                    <span>${project.progress}%</span>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${project.progress}%"></div>
                </div>
            </div>
        </div>
        ${project.notes ? `
            <div style="margin-bottom: 20px;">
                <h4 style="color: var(--primary); margin-bottom: 8px;">Tutor Feedback</h4>
                <div style="padding: 12px; background: #F0F7FF; border-radius: 8px; border-left: 3px solid var(--primary);">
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

// ========================================
// AI HELP ASSISTANT FUNCTIONS
// ========================================

// Open help assistant modal
function openHelpAssistant() {
    document.getElementById('helpAssistantModal').classList.add('active');
    document.getElementById('chatInput').focus();
}

// Close help assistant modal
function closeHelpAssistant() {
    document.getElementById('helpAssistantModal').classList.remove('active');
}

// Handle Enter key in chat input
function handleChatKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

// Ask a question from quick topics
function askQuestion(question) {
    document.getElementById('chatInput').value = question;
    sendMessage();
}

// Send message
function sendMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();

    if (!message) return;

    // Add user message
    addUserMessage(message);

    // Clear input
    input.value = '';

    // Show typing indicator
    showTypingIndicator();

    // Generate and show AI response after a short delay
    setTimeout(() => {
        removeTypingIndicator();
        const response = generateAIResponse(message);
        addAssistantMessage(response);
    }, 1000 + Math.random() * 1000); // Random delay between 1-2 seconds for realism
}

// Add user message to chat
function addUserMessage(message) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'user-message';
    messageDiv.innerHTML = `
        <div class="user-message-bubble">
            <p style="margin: 0;">${escapeHtml(message)}</p>
        </div>
    `;
    chatMessages.appendChild(messageDiv);
    scrollToBottom();
}

// Add assistant message to chat
function addAssistantMessage(message) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'assistant-message';
    messageDiv.innerHTML = `
        <div style="display: flex; align-items: start; gap: 12px;">
            <div style="width: 36px; height: 36px; background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; flex-shrink: 0;">
                <span class="material-icons" style="font-size: 20px;">smart_toy</span>
            </div>
            <div style="background: white; padding: 12px 16px; border-radius: 12px; border-top-left-radius: 4px; flex: 1;">
                ${message}
            </div>
        </div>
    `;
    chatMessages.appendChild(messageDiv);
    scrollToBottom();
}

// Show typing indicator
function showTypingIndicator() {
    const chatMessages = document.getElementById('chatMessages');
    const typingDiv = document.createElement('div');
    typingDiv.id = 'typingIndicator';
    typingDiv.className = 'assistant-message';
    typingDiv.innerHTML = `
        <div style="display: flex; align-items: start; gap: 12px;">
            <div style="width: 36px; height: 36px; background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; flex-shrink: 0;">
                <span class="material-icons" style="font-size: 20px;">smart_toy</span>
            </div>
            <div style="background: white; padding: 12px 16px; border-radius: 12px; border-top-left-radius: 4px;">
                <p style="margin: 0; color: #999;">Thinking...</p>
            </div>
        </div>
    `;
    chatMessages.appendChild(typingDiv);
    scrollToBottom();
}

// Remove typing indicator
function removeTypingIndicator() {
    const indicator = document.getElementById('typingIndicator');
    if (indicator) {
        indicator.remove();
    }
}

// Scroll chat to bottom
function scrollToBottom() {
    const chatMessages = document.getElementById('chatMessages');
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Generate AI response based on question
function generateAIResponse(question) {
    const lowerQuestion = question.toLowerCase();

    // Get active projects
    const activeProjects = currentStudent.projects.filter(p => p.status === 'in-progress');
    const notStartedProjects = currentStudent.projects.filter(p => p.status === 'not-started');

    // Research requests - handle asynchronously
    if (lowerQuestion.includes('research') || lowerQuestion.includes('search for') ||
        lowerQuestion.includes('find information') || lowerQuestion.includes('look up')) {

        // Extract search topic
        let searchTopic = extractSearchTopic(question);

        if (searchTopic) {
            // Trigger async research
            performWebResearch(searchTopic);
            return `
                <p style="margin: 0 0 12px 0;"><strong>I'll research "${searchTopic}" for you!</strong></p>
                <p style="margin: 0;">Searching Wikipedia and other educational sources...</p>
                <div style="display: flex; align-items: center; gap: 8px; margin-top: 12px; color: var(--primary);">
                    <span class="material-icons rotating">sync</span>
                    <span>Gathering information...</span>
                </div>
            `;
        } else {
            return `
                <p style="margin: 0 0 12px 0;"><strong>I can help you research topics for your projects!</strong></p>
                <p style="margin: 0 0 12px 0;">Try asking me to research something specific, like:</p>
                <ul style="margin: 0; padding-left: 20px;">
                    <li>"Research the solar system"</li>
                    <li>"Search for information about creative writing"</li>
                    <li>"Look up sustainable gardening"</li>
                    <li>"Find information about [any topic]"</li>
                </ul>
            `;
        }
    }

    // Getting started questions
    if (lowerQuestion.includes('get started') || lowerQuestion.includes('begin') || lowerQuestion.includes('start')) {
        if (notStartedProjects.length > 0) {
            const project = notStartedProjects[0];
            return `
                <p style="margin: 0 0 12px 0;"><strong>Great question! Let's get you started on "${project.title}".</strong></p>
                <p style="margin: 0 0 12px 0;">Here's a step-by-step guide:</p>
                <ol class="step-list">
                    <li><strong>Understand the goal:</strong> ${project.description}</li>
                    <li><strong>Review learning objectives:</strong> ${project.goals || 'Ask your tutor about specific learning goals'}</li>
                    <li><strong>Break it down:</strong> Divide the project into smaller tasks you can complete one at a time</li>
                    <li><strong>Gather materials:</strong> Make a list of everything you'll need</li>
                    <li><strong>Create a timeline:</strong> Set mini-deadlines for each task</li>
                </ol>
                <div class="tip-box">
                    <strong>💡 Tip:</strong> Start with research! Understanding your topic well makes the rest of the project much easier.
                </div>
            `;
        } else if (activeProjects.length > 0) {
            const project = activeProjects[0];
            return `
                <p style="margin: 0 0 12px 0;"><strong>You're already working on "${project.title}"! Here's how to make progress:</strong></p>
                <ol class="step-list">
                    <li><strong>Review what you've done:</strong> You're at ${project.progress}% completion - great work!</li>
                    <li><strong>Identify the next task:</strong> What's the next logical step in your project?</li>
                    <li><strong>Set a mini-goal:</strong> Choose one specific thing to complete today</li>
                    <li><strong>Work focused:</strong> Spend 30-45 minutes on just that task</li>
                    <li><strong>Track your progress:</strong> Update your completion status as you go</li>
                </ol>
                ${project.notes ? `<div class="tip-box"><strong>📝 Your tutor says:</strong> ${project.notes}</div>` : ''}
            `;
        }
    }

    // Learning goals questions
    if (lowerQuestion.includes('learning goal') || lowerQuestion.includes('learn') || lowerQuestion.includes('objective')) {
        if (currentStudent.projects.length > 0) {
            let response = '<p style="margin: 0 0 12px 0;"><strong>Here are your learning goals for each project:</strong></p>';
            currentStudent.projects.forEach(project => {
                response += `
                    <div style="margin-bottom: 16px; padding: 12px; background: #F0F7FF; border-radius: 8px; border-left: 3px solid var(--primary);">
                        <p style="margin: 0 0 8px 0; font-weight: 500; color: var(--primary);">${project.title}</p>
                        <p style="margin: 0; color: #555;">${project.goals || 'Ask your tutor to define specific learning goals for this project'}</p>
                    </div>
                `;
            });
            response += `
                <div class="tip-box">
                    <strong>💡 Remember:</strong> These goals help you understand WHY you're doing the project, not just WHAT you're doing!
                </div>
            `;
            return response;
        }
    }

    // Progress improvement questions
    if (lowerQuestion.includes('improve') || lowerQuestion.includes('better') || lowerQuestion.includes('faster')) {
        return `
            <p style="margin: 0 0 12px 0;"><strong>Here are proven strategies to improve your progress:</strong></p>
            <ol class="step-list">
                <li><strong>Set a schedule:</strong> Work on your project at the same time each day (consistency is key!)</li>
                <li><strong>Eliminate distractions:</strong> Find a quiet space and put away your phone</li>
                <li><strong>Use the Pomodoro Technique:</strong> Work for 25 minutes, then take a 5-minute break</li>
                <li><strong>Ask for help early:</strong> Don't wait until you're stuck - ask questions as soon as you're unsure</li>
                <li><strong>Celebrate small wins:</strong> Acknowledge each milestone you complete!</li>
            </ol>
            <div class="tip-box">
                <strong>💡 Pro tip:</strong> Quality over speed! It's better to do great work slowly than rush and make mistakes.
            </div>
        `;
    }

    // Next steps questions
    if (lowerQuestion.includes('next') || lowerQuestion.includes('what should') || lowerQuestion.includes('focus')) {
        if (activeProjects.length > 0) {
            const project = activeProjects[0];
            let nextSteps = '';

            if (project.progress < 25) {
                nextSteps = `
                    <p style="margin: 0 0 12px 0;"><strong>You're in the early stages of "${project.title}". Focus on:</strong></p>
                    <ol class="step-list">
                        <li><strong>Research phase:</strong> Gather information and understand the topic deeply</li>
                        <li><strong>Planning:</strong> Create an outline or plan for your project</li>
                        <li><strong>Resource gathering:</strong> Collect all materials, sources, or tools you'll need</li>
                    </ol>
                `;
            } else if (project.progress < 75) {
                nextSteps = `
                    <p style="margin: 0 0 12px 0;"><strong>You're making good progress on "${project.title}"! Next steps:</strong></p>
                    <ol class="step-list">
                        <li><strong>Main work phase:</strong> Focus on creating the core content or deliverable</li>
                        <li><strong>Check your work:</strong> Review what you've done so far for quality</li>
                        <li><strong>Stay organized:</strong> Keep all your materials and notes well-organized</li>
                        <li><strong>Ask for feedback:</strong> Share your progress with your tutor for guidance</li>
                    </ol>
                `;
            } else {
                nextSteps = `
                    <p style="margin: 0 0 12px 0;"><strong>You're almost done with "${project.title}"! Final steps:</strong></p>
                    <ol class="step-list">
                        <li><strong>Complete final tasks:</strong> Finish any remaining work</li>
                        <li><strong>Review and revise:</strong> Check for errors and make improvements</li>
                        <li><strong>Polish:</strong> Make sure everything looks professional and complete</li>
                        <li><strong>Prepare presentation:</strong> Get ready to share your work!</li>
                    </ol>
                `;
            }

            return nextSteps + (project.notes ? `<div class="tip-box"><strong>📝 Your tutor says:</strong> ${project.notes}</div>` : '');
        }
    }

    // Project-specific questions
    for (let project of currentStudent.projects) {
        if (lowerQuestion.includes(project.title.toLowerCase())) {
            return `
                <p style="margin: 0 0 12px 0;"><strong>Let me help you with "${project.title}"</strong></p>
                <p style="margin: 0 0 12px 0;"><strong>Project Description:</strong> ${project.description}</p>
                <p style="margin: 0 0 12px 0;"><strong>Learning Goals:</strong> ${project.goals}</p>
                <p style="margin: 0 0 12px 0;"><strong>Current Progress:</strong> ${project.progress}%</p>
                ${project.notes ? `<div class="tip-box"><strong>📝 Recent feedback from your tutor:</strong> ${project.notes}</div>` : ''}
                <p style="margin: 12px 0 0 0;">What specific aspect would you like help with? Feel free to ask about getting started, improving your work, or next steps!</p>
            `;
        }
    }

    // Help/guidance questions
    if (lowerQuestion.includes('help') || lowerQuestion.includes('stuck') || lowerQuestion.includes('confused')) {
        return `
            <p style="margin: 0 0 12px 0;"><strong>I'm here to help! Here are some things I can assist with:</strong></p>
            <ul style="margin: 0; padding-left: 20px;">
                <li>Understanding your project requirements and goals</li>
                <li>Breaking down complex tasks into smaller steps</li>
                <li>Suggesting strategies to improve your progress</li>
                <li>Explaining concepts related to your projects</li>
                <li>Helping you plan your next steps</li>
            </ul>
            <p style="margin: 12px 0 0 0;">Try asking me specific questions like "How do I get started?" or "What should I focus on next?"</p>
        `;
    }

    // Time management questions
    if (lowerQuestion.includes('time') || lowerQuestion.includes('when') || lowerQuestion.includes('schedule')) {
        return `
            <p style="margin: 0 0 12px 0;"><strong>Great question! Here's how to manage your project time effectively:</strong></p>
            <ol class="step-list">
                <li><strong>Estimate task duration:</strong> Think about how long each part will take</li>
                <li><strong>Work backwards:</strong> Start from your deadline and plan accordingly</li>
                <li><strong>Build in buffer time:</strong> Things often take longer than expected!</li>
                <li><strong>Set daily goals:</strong> What can you accomplish in 30-60 minutes today?</li>
                <li><strong>Track your time:</strong> Notice how long tasks actually take to improve future planning</li>
            </ol>
            <div class="tip-box">
                <strong>💡 Remember:</strong> Consistent small efforts beat last-minute cramming every time!
            </div>
        `;
    }

    // Default response
    return `
        <p style="margin: 0 0 12px 0;">That's an interesting question! While I may not have a specific answer for that, I can help you with:</p>
        <ul style="margin: 0 0 12px 0; padding-left: 20px;">
            <li><strong>Understanding your projects:</strong> Ask about any of your ${currentStudent.projects.length} project${currentStudent.projects.length !== 1 ? 's' : ''}</li>
            <li><strong>Getting started:</strong> I can guide you through beginning a new project</li>
            <li><strong>Learning strategies:</strong> Tips to improve your progress and learning</li>
            <li><strong>Next steps:</strong> Help figuring out what to do next</li>
        </ul>
        <p style="margin: 0;">Try clicking one of the quick help topics above, or ask me something specific about your assignments!</p>
    `;
}

// Extract search topic from question
function extractSearchTopic(question) {
    const lowerQuestion = question.toLowerCase();

    // Try to extract topic after common research phrases
    const patterns = [
        /research\s+(?:about\s+)?(.+)/i,
        /search\s+for\s+(?:information\s+)?(?:about\s+)?(.+)/i,
        /find\s+information\s+(?:about\s+)?(?:on\s+)?(.+)/i,
        /look\s+up\s+(.+)/i,
        /tell\s+me\s+about\s+(.+)/i,
        /what\s+(?:is|are)\s+(.+)/i
    ];

    for (let pattern of patterns) {
        const match = question.match(pattern);
        if (match && match[1]) {
            return match[1].trim().replace(/\?$/, '');
        }
    }

    return null;
}

// Perform web research using Wikipedia API
async function performWebResearch(topic) {
    try {
        // Wikipedia API endpoint
        const apiUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(topic)}`;

        const response = await fetch(apiUrl);

        if (!response.ok) {
            throw new Error('Research failed');
        }

        const data = await response.json();

        // Format and display the research results
        displayResearchResults(topic, data);

    } catch (error) {
        // Fallback: try searching for the topic
        try {
            const searchUrl = `https://en.wikipedia.org/w/api.php?action=opensearch&search=${encodeURIComponent(topic)}&limit=5&namespace=0&format=json&origin=*`;
            const searchResponse = await fetch(searchUrl);
            const searchData = await searchResponse.json();

            if (searchData[1] && searchData[1].length > 0) {
                // Get summary for first result
                const firstResult = searchData[1][0];
                const summaryUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(firstResult)}`;
                const summaryResponse = await fetch(summaryUrl);
                const summaryData = await summaryResponse.json();

                displayResearchResults(firstResult, summaryData, searchData);
            } else {
                displayResearchError(topic);
            }
        } catch (searchError) {
            displayResearchError(topic);
        }
    }
}

// Display research results
function displayResearchResults(topic, data, searchData = null) {
    let resultsHtml = `
        <div style="margin-bottom: 12px;">
            <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 12px;">
                <span class="material-icons" style="color: var(--secondary);">check_circle</span>
                <strong style="color: var(--secondary);">Research Complete!</strong>
            </div>
        </div>

        <div style="background: linear-gradient(135deg, #E8F5E9 0%, #C8E6C9 100%); padding: 16px; border-radius: 12px; margin-bottom: 16px;">
            <h4 style="margin: 0 0 8px 0; color: var(--secondary-dark);">${data.title}</h4>
            ${data.description ? `<p style="margin: 0 0 12px 0; font-style: italic; color: #555;">${data.description}</p>` : ''}
            <p style="margin: 0; color: #333; line-height: 1.6;">${data.extract}</p>
        </div>
    `;

    // Add "Read more" link
    if (data.content_urls && data.content_urls.desktop) {
        resultsHtml += `
            <div style="margin-bottom: 12px;">
                <a href="${data.content_urls.desktop.page}" target="_blank" style="color: var(--primary); text-decoration: none; display: inline-flex; align-items: center; gap: 4px;">
                    <span class="material-icons" style="font-size: 18px;">open_in_new</span>
                    <span>Read full article on Wikipedia</span>
                </a>
            </div>
        `;
    }

    // Add related topics if available from search
    if (searchData && searchData[1] && searchData[1].length > 1) {
        resultsHtml += `
            <div style="margin-top: 16px; padding-top: 16px; border-top: 1px solid #E0E0E0;">
                <p style="margin: 0 0 8px 0; font-weight: 500; color: #666;">Related topics you might want to research:</p>
                <div style="display: flex; flex-wrap: wrap; gap: 8px;">
        `;

        for (let i = 1; i < Math.min(searchData[1].length, 5); i++) {
            resultsHtml += `
                <button class="quick-topic-btn" onclick="askQuestion('Research ${searchData[1][i]}')" style="font-size: 0.8rem;">
                    ${searchData[1][i]}
                </button>
            `;
        }

        resultsHtml += `
                </div>
            </div>
        `;
    }

    // Add helpful tips
    resultsHtml += `
        <div class="tip-box" style="margin-top: 16px;">
            <strong>💡 Study Tips:</strong> Take notes on the key points above. Try to explain the concept in your own words to make sure you understand it!
        </div>
    `;

    addAssistantMessage(resultsHtml);
}

// Display research error
function displayResearchError(topic) {
    const errorHtml = `
        <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 12px;">
            <span class="material-icons" style="color: var(--error);">error</span>
            <strong>Couldn't find information</strong>
        </div>
        <p style="margin: 0 0 12px 0;">I couldn't find detailed information about "${topic}" on Wikipedia.</p>
        <p style="margin: 0 0 12px 0;"><strong>Try these tips:</strong></p>
        <ul style="margin: 0; padding-left: 20px;">
            <li>Check your spelling</li>
            <li>Try using different keywords</li>
            <li>Be more specific (e.g., "solar system planets" instead of just "space")</li>
            <li>Ask your tutor for recommended resources</li>
        </ul>
        <div class="tip-box" style="margin-top: 12px;">
            <strong>💡 Tip:</strong> You can also try researching related topics or breaking down your question into smaller parts!
        </div>
    `;

    addAssistantMessage(errorHtml);
}

// ========================================
// PROFILE AND ASSIGNMENT MANAGEMENT
// ========================================

// Create Profile Modal Functions
function openCreateProfileModal() {
    document.getElementById('createProfileModal').classList.add('active');
}

function closeCreateProfileModal() {
    document.getElementById('createProfileModal').classList.remove('active');
    document.getElementById('createProfileForm').reset();
}

// Handle profile creation
document.getElementById('createProfileForm')?.addEventListener('submit', function(e) {
    e.preventDefault();

    const newStudent = {
        id: students.length > 0 ? Math.max(...students.map(s => s.id)) + 1 : 1,
        name: document.getElementById('newStudentName').value,
        grade: document.getElementById('newStudentGrade').value,
        email: document.getElementById('newStudentEmail').value || null,
        projects: [],
        createdAt: new Date().toISOString()
    };

    students.push(newStudent);
    saveStudentsToStorage();

    // Select the new student
    populateStudentSelector();
    document.getElementById('studentSelector').value = newStudent.id;
    handleStudentSelect({ target: { value: newStudent.id } });

    closeCreateProfileModal();

    // Show success message
    alert(`Welcome, ${newStudent.name}! Your profile has been created. Ask your tutor to assign projects to you.`);
});

// Upload Assignment Modal Functions
function openUploadModal(projectId) {
    document.getElementById('uploadProjectId').value = projectId;
    document.getElementById('uploadAssignmentModal').classList.add('active');
}

function closeUploadModal() {
    document.getElementById('uploadAssignmentModal').classList.remove('active');
    document.getElementById('uploadAssignmentForm').reset();
    document.getElementById('uploadPreview').style.display = 'none';
}

// Handle file selection
function handleFileSelect(e) {
    const file = e.target.files[0];
    if (file) {
        document.getElementById('uploadFileName').textContent = file.name;
        document.getElementById('uploadPreview').style.display = 'block';
    }
}

// Handle assignment upload
document.getElementById('uploadAssignmentForm')?.addEventListener('submit', function(e) {
    e.preventDefault();

    const projectId = parseInt(document.getElementById('uploadProjectId').value);
    const file = document.getElementById('assignmentFile').files[0];
    const notes = document.getElementById('assignmentNotes').value;

    if (!file) {
        alert('Please select a file to upload');
        return;
    }

    // Find the project
    const project = currentStudent.projects.find(p => p.id === projectId);
    if (!project) {
        alert('Project not found');
        return;
    }

    // Initialize submissions array if it doesn't exist
    if (!project.submissions) {
        project.submissions = [];
    }

    // Create submission object (in real app, would upload file to server)
    const submission = {
        id: project.submissions.length > 0 ? Math.max(...project.submissions.map(s => s.id)) + 1 : 1,
        fileName: file.name,
        fileSize: file.size,
        fileType: file.type,
        notes: notes,
        uploadedAt: new Date().toISOString(),
        status: 'pending', // pending, reviewed, approved
        tutorFeedback: null
    };

    project.submissions.push(submission);
    saveStudentsToStorage();

    closeUploadModal();
    loadProjects(); // Refresh the project list

    // Show success message
    alert(`Assignment "${file.name}" uploaded successfully!`);
});

// View Submissions Modal Functions
function openViewSubmissionsModal(projectId) {
    const project = currentStudent.projects.find(p => p.id === projectId);
    if (!project) return;

    const submissionsList = document.getElementById('submissionsList');

    if (!project.submissions || project.submissions.length === 0) {
        submissionsList.innerHTML = '<p style="color: #666; text-align: center; padding: 20px;">No submissions yet. Upload your work to get started!</p>';
    } else {
        submissionsList.innerHTML = `
            <h4 style="margin: 0 0 16px 0; color: var(--primary);">${project.title}</h4>
            ${project.submissions.map(sub => `
                <div style="background: #F5F5F5; padding: 16px; border-radius: 8px; margin-bottom: 12px; border-left: 4px solid ${getSubmissionStatusColor(sub.status)};">
                    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 8px;">
                        <div style="display: flex; align-items: center; gap: 8px;">
                            <span class="material-icons" style="color: var(--primary);">${getFileIcon(sub.fileName)}</span>
                            <strong>${sub.fileName}</strong>
                        </div>
                        <span class="status-badge status-${sub.status}" style="background: ${getSubmissionStatusColor(sub.status)}; color: white;">
                            ${formatStatus(sub.status)}
                        </span>
                    </div>
                    <div style="font-size: 0.85rem; color: #666; margin-bottom: 8px;">
                        <strong>Uploaded:</strong> ${new Date(sub.uploadedAt).toLocaleString()}
                    </div>
                    ${sub.notes ? `
                        <div style="margin-bottom: 8px;">
                            <strong style="font-size: 0.85rem;">Your notes:</strong>
                            <p style="margin: 4px 0 0 0; color: #555; font-size: 0.9rem;">${sub.notes}</p>
                        </div>
                    ` : ''}
                    ${sub.tutorFeedback ? `
                        <div style="background: white; padding: 12px; border-radius: 4px; margin-top: 8px;">
                            <div style="font-size: 0.85rem; font-weight: 500; color: var(--primary); margin-bottom: 4px;">
                                <span class="material-icons" style="vertical-align: middle; font-size: 16px;">rate_review</span>
                                Tutor Feedback
                            </div>
                            <p style="margin: 0; color: #555; font-size: 0.9rem;">${sub.tutorFeedback}</p>
                        </div>
                    ` : `
                        <div style="font-size: 0.85rem; color: #999; font-style: italic;">Waiting for tutor review...</div>
                    `}
                </div>
            `).join('')}
        `;
    }

    document.getElementById('viewSubmissionsModal').classList.add('active');
}

function closeViewSubmissionsModal() {
    document.getElementById('viewSubmissionsModal').classList.remove('active');
}

// Helper functions for submissions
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

// ========================================
// FLASHCARD SYSTEM WITH SPACED REPETITION
// ========================================

// Initialize flashcards for student if not exists
function initFlashcards() {
    if (!currentStudent.flashcards) {
        currentStudent.flashcards = [];
    }
}

// Load and display flashcards
function loadFlashcards() {
    initFlashcards();

    const flashcardsList = document.getElementById('flashcardsList');
    const totalCards = currentStudent.flashcards.length;
    const dueCards = getDueFlashcards().length;
    const masteredCards = currentStudent.flashcards.filter(f => f.masteryLevel >= 5).length;

    document.getElementById('totalCards').textContent = totalCards;
    document.getElementById('dueCards').textContent = dueCards;
    document.getElementById('masteredCards').textContent = masteredCards;

    // Enable/disable study button
    const studyButton = document.getElementById('studyButton');
    if (dueCards > 0) {
        studyButton.disabled = false;
        studyButton.textContent = `Study ${dueCards} Card${dueCards !== 1 ? 's' : ''}`;
    } else {
        studyButton.disabled = true;
        studyButton.innerHTML = '<span class="material-icons" style="vertical-align: middle; font-size: 24px;">check_circle</span> All Caught Up!';
    }

    // Display flashcards list
    if (totalCards === 0) {
        flashcardsList.innerHTML = '<p style="color: #666; text-align: center; padding: 20px;">No flashcards yet. Create your first one to start studying!</p>';
        return;
    }

    flashcardsList.innerHTML = currentStudent.flashcards.map((card, index) => {
        const isDue = isCardDue(card);
        const badge = getFlashcardBadge(card);
        const nextReview = card.nextReview ? new Date(card.nextReview).toLocaleDateString() : 'Not reviewed';

        return `
            <div class="flashcard-item">
                <div class="flashcard-item-header">
                    <div class="flashcard-item-front">${card.front}</div>
                    <div>
                        <span class="flashcard-badge badge-${badge.class}">${badge.text}</span>
                    </div>
                </div>
                <div style="font-size: 0.85rem; color: #666; margin-bottom: 8px;">
                    <strong>Next review:</strong> ${nextReview}
                    ${isDue ? '<span style="color: var(--accent); font-weight: 500;"> • Due now!</span>' : ''}
                </div>
                <div style="display: flex; gap: 8px;">
                    <button class="btn-text" onclick="viewFlashcard(${index})" style="flex: 1;">
                        <span class="material-icons" style="vertical-align: middle; font-size: 16px;">visibility</span>
                        View
                    </button>
                    <button class="btn-text" onclick="deleteFlashcard(${index})" style="color: var(--error);">
                        <span class="material-icons" style="vertical-align: middle; font-size: 16px;">delete</span>
                        Delete
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

// Get flashcard badge
function getFlashcardBadge(card) {
    if (!card.lastReviewed) {
        return { class: 'new', text: 'New' };
    } else if (card.masteryLevel >= 5) {
        return { class: 'mastered', text: 'Mastered' };
    } else {
        return { class: 'learning', text: 'Learning' };
    }
}

// Check if card is due for review
function isCardDue(card) {
    if (!card.nextReview) return true;
    return new Date(card.nextReview) <= new Date();
}

// Get cards due for review
function getDueFlashcards() {
    initFlashcards();
    return currentStudent.flashcards.filter(card => isCardDue(card));
}

// Populate project dropdown in flashcard creation
function populateFlashcardProjectDropdown() {
    const dropdown = document.getElementById('flashcardProject');
    dropdown.innerHTML = '<option value="">General / Not project-specific</option>';

    currentStudent.projects.forEach(project => {
        const option = document.createElement('option');
        option.value = project.id;
        option.textContent = project.title;
        dropdown.appendChild(option);
    });
}

// Create Flashcard Modal Functions
function openCreateFlashcardModal() {
    document.getElementById('createFlashcardModal').classList.add('active');
}

function closeCreateFlashcardModal() {
    document.getElementById('createFlashcardModal').classList.remove('active');
    document.getElementById('createFlashcardForm').reset();
}

// Handle flashcard creation
document.getElementById('createFlashcardForm')?.addEventListener('submit', function(e) {
    e.preventDefault();

    initFlashcards();

    const newCard = {
        id: currentStudent.flashcards.length > 0 ? Math.max(...currentStudent.flashcards.map(c => c.id)) + 1 : 1,
        front: document.getElementById('flashcardFront').value,
        back: document.getElementById('flashcardBack').value,
        projectId: document.getElementById('flashcardProject').value || null,
        createdAt: new Date().toISOString(),
        lastReviewed: null,
        nextReview: new Date().toISOString(), // Due immediately
        reviewCount: 0,
        masteryLevel: 0,
        interval: 1 // Days until next review
    };

    currentStudent.flashcards.push(newCard);
    saveStudentsToStorage();

    closeCreateFlashcardModal();
    loadFlashcards();

    alert('Flashcard created successfully!');
});

// View single flashcard
function viewFlashcard(index) {
    const card = currentStudent.flashcards[index];
    alert(`Front: ${card.front}\n\nBack: ${card.back}`);
}

// Delete flashcard
function deleteFlashcard(index) {
    if (confirm('Are you sure you want to delete this flashcard?')) {
        currentStudent.flashcards.splice(index, 1);
        saveStudentsToStorage();
        loadFlashcards();
    }
}

// ========================================
// STUDY SESSION FUNCTIONS
// ========================================

let studySession = {
    cards: [],
    currentIndex: 0,
    isFlipped: false
};

// Start study session
function startStudySession() {
    studySession.cards = getDueFlashcards();

    if (studySession.cards.length === 0) {
        alert('No cards due for review right now. Great job staying on top of your studies!');
        return;
    }

    studySession.currentIndex = 0;
    studySession.isFlipped = false;

    document.getElementById('studySessionModal').classList.add('active');
    document.getElementById('sessionComplete').style.display = 'none';
    document.getElementById('studyCard').style.display = 'block';
    document.getElementById('ratingButtons').style.display = 'none';

    showCurrentCard();
}

// Show current card in study session
function showCurrentCard() {
    if (studySession.currentIndex >= studySession.cards.length) {
        showSessionComplete();
        return;
    }

    const card = studySession.cards[studySession.currentIndex];
    const flashcard = document.getElementById('flashcard');

    document.getElementById('cardFront').textContent = card.front;
    document.getElementById('cardBack').textContent = card.back;
    document.getElementById('sessionProgress').textContent =
        `Card ${studySession.currentIndex + 1} of ${studySession.cards.length}`;

    flashcard.classList.remove('flipped');
    studySession.isFlipped = false;
    document.getElementById('ratingButtons').style.display = 'none';
}

// Flip card
function flipCard() {
    const flashcard = document.getElementById('flashcard');
    flashcard.classList.toggle('flipped');
    studySession.isFlipped = !studySession.isFlipped;

    if (studySession.isFlipped) {
        document.getElementById('ratingButtons').style.display = 'block';
    }
}

// Rate card difficulty and apply spaced repetition
function rateCard(difficulty) {
    const card = studySession.cards[studySession.currentIndex];
    const originalCard = currentStudent.flashcards.find(c => c.id === card.id);

    // Update review count
    originalCard.reviewCount++;
    originalCard.lastReviewed = new Date().toISOString();

    // Spaced Repetition Algorithm
    let newInterval;
    let masteryChange;

    switch(difficulty) {
        case 'hard':
            newInterval = 1; // Review tomorrow
            masteryChange = -1;
            break;
        case 'medium':
            newInterval = Math.max(3, originalCard.interval * 1.5);
            masteryChange = 0;
            break;
        case 'easy':
            newInterval = Math.max(7, originalCard.interval * 2.5);
            masteryChange = 1;
            break;
    }

    originalCard.interval = Math.round(newInterval);
    originalCard.masteryLevel = Math.max(0, Math.min(10, originalCard.masteryLevel + masteryChange));

    // Calculate next review date
    const nextDate = new Date();
    nextDate.setDate(nextDate.getDate() + originalCard.interval);
    originalCard.nextReview = nextDate.toISOString();

    saveStudentsToStorage();

    // Move to next card
    studySession.currentIndex++;
    showCurrentCard();
}

// Show session complete screen
function showSessionComplete() {
    document.getElementById('studyCard').style.display = 'none';
    document.getElementById('ratingButtons').style.display = 'none';
    document.getElementById('sessionComplete').style.display = 'block';
}

// End study session
function endStudySession() {
    document.getElementById('studySessionModal').classList.remove('active');
    loadFlashcards(); // Refresh the flashcard list
}

// Initialize on load
document.addEventListener('DOMContentLoaded', initDashboard);
