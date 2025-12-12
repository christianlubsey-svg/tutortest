# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

TutorTrack is an HTML prototype for a project-based learning management system. It enables tutors to track student projects, students to view their assignments and progress, and parents/caretakers to monitor their child's learning journey.

## Development Commands

This is a static HTML/CSS/JavaScript prototype. To run:
- Open `index.html` in a web browser
- Use a local development server for best results: `python -m http.server 8000` or `npx serve`

## Architecture

### File Structure

- `index.html` - Landing page with role selection (Tutor/Student/Parent)
- `tutor-dashboard.html` - Tutor interface for managing students and projects
- `student-dashboard.html` - Student interface for viewing assigned projects
- `parent-dashboard.html` - Parent interface for monitoring child's progress
- `styles.css` - Material Design 3 styling with educational color scheme
- `tutor-app.js` - Tutor dashboard functionality and data management
- `student-app.js` - Student dashboard functionality
- `parent-app.js` - Parent dashboard functionality with timeline view

### Design System

The prototype uses Google Material Design 3 principles with an educational color palette:
- Primary: Blue (#1976D2) - Trust and learning
- Secondary: Green (#4CAF50) - Growth and progress
- Accent: Amber (#FFC107) - Active/in-progress states
- All components follow Material Design elevation, typography, and spacing guidelines

### Data Structure

Sample data is stored in JavaScript arrays with the following structure:
- Students have: id, name, grade, projects[]
- Projects have: id, title, description, goals, status, progress, notes, startDate, lastUpdate
- Project statuses: "not-started", "in-progress", "completed"

### Key Features

**Tutor Dashboard:**
- View all students and their projects
- Add new students and projects
- Update project progress and status
- Add feedback notes for students

**Student Dashboard:**
- View assigned projects
- See progress and learning goals
- Read tutor feedback
- Track completion status
- **AI Learning Assistant:** Interactive chat-based help system that provides:
  - Step-by-step guidance for getting started on projects
  - Personalized advice based on current project status
  - Learning strategies and study tips
  - Answers to common questions about assignments
  - **Web research capability** using Wikipedia API for real-time educational content
  - Context-aware responses using student's actual project data
  - Related topic suggestions for deeper learning

**Parent Dashboard:**
- Monitor child's project progress
- View learning journey timeline
- See overall statistics (completion rate, active projects)
- Read detailed tutor feedback
- Filter projects by status
