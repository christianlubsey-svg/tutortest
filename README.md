# TutorTrack - Project-Based Learning Progress Tracker

A Material Design HTML prototype for tracking student project-based learning initiatives. This system allows tutors to manage student projects, students to view their progress, and parents/caretakers to monitor their child's learning journey.

## Features

### For Tutors
- Manage multiple students and their projects
- Create and assign new projects with learning goals
- Track project progress and status
- Provide feedback notes to students
- Update project completion percentages
- **View Student Submissions** - Review uploaded assignments
- **Provide Feedback** - Add comments and change submission status (Pending/Reviewed/Approved)
- **Monitor Engagement** - See pending submissions that need review

### For Students
- **Create Your Own Profile** - Register with your name and grade level
- View all assigned projects
- See project descriptions and learning goals
- Track personal progress
- Read tutor feedback and guidance
- View project details and requirements
- **Upload Assignments** - Submit work for any project (PDF, Word, images, etc.)
- **View Submission History** - See all your uploads and tutor feedback
- **Track Submission Status** - Know if work is pending review, reviewed, or approved
- **Flashcard System with Spaced Repetition** - Master your learning:
  - Create custom flashcards for any topic or project
  - Smart spaced repetition algorithm schedules optimal review times
  - Rate card difficulty (Hard/Medium/Easy) to adjust review intervals
  - Track mastery levels and progress
  - Study due cards with interactive flip animations
  - See statistics (total cards, due today, mastered)
- **AI Learning Assistant** - Get instant help with:
  - Step-by-step guidance on how to start and complete projects
  - Personalized learning strategies based on current progress
  - Answers to questions about assignments
  - **Web research capability** - Search Wikipedia for educational content on any topic
  - Study tips and time management advice
  - Context-aware responses using your actual project data

### For Parents/Caretakers
- Monitor child's learning progress
- View project timeline and history
- See overall statistics (total, active, completed projects)
- Read detailed tutor feedback
- Filter projects by status
- Track average progress across all projects

## Getting Started

### Running the Prototype

1. **Simple Method**: Open `index.html` in your web browser

2. **Recommended Method** (for better compatibility):
   ```bash
   # Using Python
   python -m http.server 8000

   # Or using Node.js
   npx serve
   ```
   Then navigate to `http://localhost:8000`

### Navigation

1. Start at the landing page (`index.html`)
2. Select your role: Tutor, Student, or Parent
3. Explore the corresponding dashboard

### Using the AI Learning Assistant (Students)

The student dashboard includes an AI-powered learning assistant to help with assignments:

1. **Access the Assistant**: Click the green help button (floating in the bottom-right corner) when viewing your student dashboard
2. **Quick Topics**: Click any of the quick-help buttons for instant guidance on common topics
3. **Ask Questions**: Type your own questions in the chat box, such as:
   - "How do I get started on my project?"
   - "What are my learning goals?"
   - "What should I focus on next?"
   - "How can I improve my progress?"
4. **Web Research**: The assistant can search Wikipedia for educational content:
   - "Research the solar system"
   - "Search for information about creative writing techniques"
   - "Look up sustainable gardening practices"
   - "What is photosynthesis?"
   - Results include article summaries, links to full articles, and related topics
5. **Get Step-by-Step Help**: The assistant provides detailed, numbered steps for complex tasks
6. **Context-Aware Responses**: The assistant knows about your specific projects and progress, providing personalized advice

The AI assistant uses intelligent pattern matching to understand questions, integrates with Wikipedia's API for real-time research, and provides helpful, educational responses with step-by-step guidance tailored to each student's current projects.

### Creating a Student Profile

Students can create their own profiles:

1. Go to the Student Dashboard
2. Click "Create New Profile" button
3. Enter your full name, grade level, and optional email
4. Click "Create Profile"
5. Your profile is created and saved locally
6. Ask your tutor to assign projects to you

### Uploading Assignments

Students can submit their work for projects:

1. Select your profile from the Student Dashboard
2. Find the project you want to submit work for
3. Click "Upload Work" button on the project card
4. Choose a file (PDF, Word, images, or ZIP files accepted)
5. Optionally add notes about your submission
6. Click "Upload Assignment"
7. View your submissions by clicking "Submissions" button
8. Check back later for tutor feedback!

### Reviewing Student Work (Tutors)

Tutors can review and provide feedback on submissions:

1. Open the Tutor Dashboard
2. Projects with submissions show an indicator with count
3. Click "View Submissions" button to review student work
4. Change submission status (Pending → Reviewed → Approved)
5. Add written feedback in the text area
6. Click "Save Feedback" to send comments to the student
7. Students will see your feedback in their submissions view

### Using Flashcards for Study (Students)

Create and study flashcards with spaced repetition:

**Creating Flashcards:**
1. Select your profile from the Student Dashboard
2. Scroll to the "My Flashcards" section
3. Click "Create Flashcard"
4. Enter the question/term on the front
5. Enter the answer/definition on the back
6. Optionally link to a project
7. Click "Create Flashcard"

**Studying with Spaced Repetition:**
1. Check "Due Today" count in your flashcards section
2. Click "Start Study Session" button
3. Read the question on the front of the card
4. Click the card to flip and see the answer
5. Rate your performance:
   - **Hard** (😞) - Didn't know it well, review tomorrow
   - **Medium** (😐) - Knew it somewhat, review in 3+ days
   - **Easy** (😊) - Knew it well, review in 7+ days
6. The algorithm automatically schedules next review
7. Cards you struggle with appear more frequently
8. Mastered cards (5+ successful reviews) appear less often

**How Spaced Repetition Works:**
- New cards are due immediately
- Rating "Hard" resets interval to 1 day
- Rating "Medium" increases interval by 1.5x (minimum 3 days)
- Rating "Easy" increases interval by 2.5x (minimum 7 days)
- Mastery level increases with "Easy" ratings
- Cards with mastery level 5+ are considered "Mastered"

## Data Persistence

All data is stored in your browser's localStorage:
- Student profiles persist across sessions
- Project assignments and progress are saved automatically
- Uploaded assignment metadata is preserved (note: actual files are simulated in this prototype)
- Tutor feedback is saved and visible to students
- Flashcards and review schedules persist across sessions
- Spaced repetition intervals and mastery levels are maintained

## Sample Data

The prototype includes sample data for three students:
- **Emma Johnson** (6th Grade) - 2 projects in progress
- **Marcus Williams** (7th Grade) - 1 in progress, 1 not started
- **Sofia Chen** (5th Grade) - 1 completed project

## Design

The prototype uses Google Material Design 3 with an educational color scheme:
- **Primary Blue**: Trust and learning (#1976D2)
- **Secondary Green**: Growth and progress (#4CAF50)
- **Accent Amber**: Active states (#FFC107)

All components follow Material Design guidelines for elevation, typography, spacing, and interactions.

## Technology Stack

- HTML5
- CSS3 (Material Design 3)
- Vanilla JavaScript (ES6+)
- Google Fonts (Roboto)
- Material Icons

## File Structure

```
tutortest/
├── index.html                 # Landing page
├── tutor-dashboard.html       # Tutor interface
├── student-dashboard.html     # Student interface
├── parent-dashboard.html      # Parent interface
├── styles.css                 # Shared Material Design styles
├── tutor-app.js              # Tutor dashboard logic
├── student-app.js            # Student dashboard logic
├── parent-app.js             # Parent dashboard logic
├── CLAUDE.md                 # Development guide
└── README.md                 # This file
```

## Future Enhancements

This is a prototype to confirm functionality and requirements. Potential enhancements include:

- Backend integration with database
- User authentication and authorization
- Real-time updates and notifications
- File attachments for projects
- Project templates
- Progress analytics and reporting
- Mobile app version
- Export functionality (PDF reports)
- Messaging between tutors and parents

## Browser Compatibility

Works best in modern browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## License

This is a prototype for demonstration purposes.
