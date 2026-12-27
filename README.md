# AttendPro - Student Attendance Management System

AttendPro is a responsive, browser-based student attendance management system for managing students, classes, daily attendance, reports, leave requests, and attendance analytics. The project uses a frontend-only architecture and browser LocalStorage for demonstration data.

## Project Overview

AttendPro provides a centralized interface for school or college administrators to maintain student records and attendance workflows. It includes sample Indian school data, generated attendance records, and interactive dashboards. Real parent notifications are not sent; notification entries are simulated in the application.

## Project Objectives

- Simplify daily attendance recording and monitoring.
- Provide searchable and maintainable student and class records.
- Generate attendance summaries and downloadable reports.
- Support leave request review and status tracking.
- Present attendance trends through charts and analytics.
- Deliver a responsive frontend experience for desktop and mobile devices.

## Key Features

- Administrator sign-in demo
- Dashboard with attendance summaries and charts
- Student management
- Class and section management
- Daily attendance register
- Individual student attendance history
- Attendance reports with CSV and PDF export
- Leave request management
- Attendance analytics
- Simulated parent notifications
- Global search, theme switching, toasts, and responsive navigation

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Chart.js
- jsPDF
- Font Awesome
- Google Fonts
- Browser LocalStorage

## Project Folder Structure

```text
AttendPro-Student-Attendance-System/
|-- index.html
|-- attendance.html
|-- students.html
|-- classes.html
|-- leaves.html
|-- reports.html
|-- history.html
|-- analytics.html
|-- css/
|   |-- style.css
|   |-- dashboard.css
|   `-- responsive.css
|-- js/
|   |-- app.js
|   |-- auth.js
|   |-- dashboard.js
|   |-- students.js
|   |-- classes.js
|   |-- attendance.js
|   |-- leaves.js
|   |-- reports.js
|   |-- history.js
|   `-- analytics.js
`-- README.md
```

## Installation Instructions

### Prerequisites

- A modern web browser
- Optional: Visual Studio Code with the Live Server extension

### Local Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/subaramd24cs/AttendPro-Student-Attendance-System.git
   ```

2. Open the cloned folder.
3. Use Live Server to open `index.html`, or run the project with any static web server.

Example using Python's built-in server:

```bash
cd AttendPro-Student-Attendance-System
python -m http.server 8000
```

Then open `http://localhost:8000`.

## How to Run

Open `index.html` or `http://localhost:8000` and sign in using the demo credentials displayed below. Demo data is initialized in the browser on first load and stored under `attendpro_data` in LocalStorage.

- Email: `admin@attendpro.demo`
- Password: `admin123`

To reset demonstration data, remove the `attendpro_data` key through browser developer tools and reload the application.

## Screenshots

Screenshots can be added here after capturing the application:

- Dashboard
- Attendance register
- Student management
- Reports
- Analytics

## Live Demo

GitHub Pages: [https://subaramd24cs.github.io/AttendPro-Student-Attendance-System/](https://subaramd24cs.github.io/AttendPro-Student-Attendance-System/)

GitHub Pages must be enabled for the repository under **Settings > Pages**, using the `main` branch and `/ (root)` folder.

## Author

**SUBARAM D**

- GitHub Profile: [https://github.com/subaramd24cs](https://github.com/subaramd24cs)
- Internship Task ID: **WD-SCH-003**
- Company: **Data Alcott Systems**
