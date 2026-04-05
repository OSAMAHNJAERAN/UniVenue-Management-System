# 🏟️ UniVenue Management System

### 📘 Course Project: TWT6223-WEB TECHNIQUES AND APPLICATION

[![Stack: LAMP](https://img.shields.io/badge/Stack-LAMP-E34F26?style=for-the-badge&logo=linux)]()
[![Language: PHP](https://img.shields.io/badge/Language-PHP-777BB4?style=for-the-badge&logo=php)](https://php.net/)
[![Course: Semester 4](https://img.shields.io/badge/Course-Semester_4-blueviolet?style=for-the-badge)]()

## 📅 Project Overview
The **UniVenue Management System** is an intuitive web platform developed to resolve resource scheduling conflicts within a university environment. It provides students and faculty a centralized portal to reserve lecture halls, auditoriums, and labs. The system strictly enforces conflict resolution ensuring that venues cannot be double-booked for the same time slot.

## 🏫 Key Features
*   **Live Venue Booking:** Browse available venues and book specific time slots instantly via an intuitive calendar interface.
*   **Conflict Prevention:** Backend logic validates schedules to ensure no overlapping reservations occur.
*   **User Roles:** Separated dashboards for Standard Users (students booking) and Admins (venues and conflict management).
*   **Automated Status Updates:** Instantly view whether a venue is currently Occupied, Available, or under Maintenance.

## 🖥️ Tech Stack
*   **Frontend:** HTML5, CSS3, JavaScript, Web Component Logic
*   **Backend:** PHP
*   **Database:** MySQL Server

## 📷 Screenshots

![Venue Management System](media/venue_system.png)
*Figure 1: Venue booking portal displaying available rooms, schedules, and active reservations.*

## 📂 Project Structure
```text
WEB_TECHNIQUES_AND_APPLICATION/
├── src/            # Application logic, UI templates, and PHP backend endpoints
├── db/             # MySQL schema definitions
└── assets/         # Project screenshots and images
```

## ⚙️ Installation & Setup
1. Ensure a local server environment is installed (e.g., XAMPP, WAMP).
2. Clone this project into your local server's `www` or `htdocs` directory.
3. Import the required database schemas into MySQL via phpMyAdmin.
4. Modify `db_connect.php` (if applicable) with your local database credentials.

## 🎓 How to Run
1. Start your Apache and MySQL instances.
2. Navigate to `http://localhost/WEB_TECHNIQUES_AND_APPLICATION/src` via your web browser.
