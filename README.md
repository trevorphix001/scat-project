# Student Coursework & Assignment Tracker (SCAT)


## Key Features

### Teacher

  * **Dashboard:** View key stats and a live "Recent Activity" feed.
  * **Student Management:** Add, view, edit, and delete student accounts.
  * **Course Management:** Create, edit, and delete courses.
  * **Assignment Management:** Create, assign, grade, and delete assignments within courses.
  * **Search:** Quickly find students by name.
  * **Profile:** Update personal information and change passwords.

### Student

  * **Personal Dashboard:** See a list of all assigned coursework, sorted by the due date.
  * **Update Status:** View assignment details and update its status (e.g., "In Progress," "Submitted").
  * **Profile Management:** Update personal and academic information.

-----

## Technology Stack

  * **Backend:** Node.js, Express.js
  * **Frontend:** EJS (Embedded JavaScript), Bootstrap 5, Custom CSS
  * **Database:** MongoDB with Mongoose
  * **Authentication:** `express-session` and `bcrypt` for password hashing

-----

## 🛠️ How to Run the Project

**1. Set Up the Project**
After downloading the folder, open a terminal inside it and run:

```bash
npm install
```

**2. Create Initial Users**
I've included scripts to create the first teacher and student accounts. Run these commands from your terminal:

```bash
node scripts/createTeacher.js
node scripts/createStudent.js
```

**3. Start the Server**
This command will start the application.

```bash
npm start
```

The website will be running at **[http://localhost:3000](https://www.google.com/search?q=http://localhost:3000)**.

-----

## Login Credentials

  * **Teacher Email:** `teacher@example.com`
  * **Student Email:** `student@example.com`
  * **Password (for both):** `password123`
