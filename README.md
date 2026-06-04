# NGO Management Platform

This is a comprehensive, role-based web application designed to streamline the internal operations of a Non-Governmental Organization (NGO). The platform provides a centralized system for managing projects from proposal to execution, handling user roles and permissions, assigning tasks, and facilitating inter-departmental workflows.

---

## ✨ Core Features

- **Role-Based Access Control (RBAC):** Granular permissions and tailored dashboards for 7 distinct user roles.
- **End-to-End Project Management:** Create detailed project proposals, assign them to managers, and track their lifecycle.
- **User & Employee Management:** A central system for creating and managing user accounts, roles, and credentials.
- **Task Delegation & Tracking:** A detailed workflow for assigning project-related tasks to employees and monitoring their status.
- **Financial & HR Modules:** Dedicated sections for finance and HR teams to manage project budgets and employee records.
- **Dynamic Form & Survey Creation:** Tools for coordinators to gather field data.

---

## 🛠️ Technology Stack

- **Framework:** [Next.js](https://nextjs.org/)
- **Language:** [TypeScript](https://www.typescriptlang.org/) & JavaScript
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **UI Components:** A combination of component libraries including [Shadcn UI](https://ui.shadcn.com/), [Ant Design](https://ant.design/), and [Material-UI (MUI)](https://mui.com/).
- **State Management:** [Redux Toolkit](https://redux-toolkit.js.org/)
- **Forms:** [React Hook Form](https://react-hook-form.com/) with [Zod](https://zod.dev/) for validation.
- **API Communication:** [Axios](https://axios-http.com/)

---

## 📇 User Roles & Permissions

The application is built around 7 distinct user roles, each with specific capabilities:

1.  **Admin:**
    - The super-user with full system access.
    - **Responsibilities:** Creates and manages all other user accounts, including setting their roles and initial passwords. Creates new projects/proposals and assigns them to Project Managers. Has a complete overview of all system activities.

2.  **Project Manager:**
    - **Responsibilities:** Manages projects assigned to them by the Admin. Breaks down project activities into specific tasks and assigns them to Employees. Monitors project progress and team performance.

3.  **Coordinator:**
    - **Responsibilities:** Facilitates coordination between teams and projects. Can also assign tasks to employees. Authorized to create surveys and forms for data collection.

4.  **Finance:**
    - **Responsibilities:** Manages the financial health of projects. Tracks budgets, expenses, and fund allocation. Generates financial reports.

5.  **HR (Human Resources):**
    - **Responsibilities:** Manages all employee records and details. Oversees the recruitment process for new personnel.

6.  **Employee:**
    - **Responsibilities:** The primary workforce. Views assigned tasks on their personal dashboard, executes them, and updates their status.

7.  **Operator:**
    - A specialized role with a defined set of operational permissions, typically related to data entry or specific system actions.

---

## 🔄 Key Workflows

This section describes the step-by-step process for major functions within the application.

### 1. How a New User (Employee) is Created

This process is handled exclusively by the **Admin**.

1.  The Admin navigates to the User Management section.
2.  They open the "Create User" form, which contains the following fields:
    - `Name`
    - `Email` (This will be the user's login username)
    - `Svitech Id` (A unique identifier that the Admin must enter manually)
    - `Password` (The Admin sets an initial password for the user)
    - `Role` (A dropdown to select one of the assignable roles, e.g., Employee, HR, etc.)
3.  Upon submission, the new user account is created. The Admin must then securely share the initial password with the new user so they can log in for the first time.

### 2. How a New Project is Created

This process is also handled exclusively by the **Admin**.

1.  The Admin goes to the "Projects" section and clicks "Create Proposal."
2.  A multi-step form opens, requiring the Admin to input comprehensive details about the project, including:
    - **Basic Information:** Project name, start/end dates.
    - **Location:** The geographical area of the project.
    - **Problem Statement:** The issue the project aims to address.
    - **Indicators:** Metrics to measure the project's success.
    - **Budget:** The total proposed budget for the project.
    - **Document Upload:** A field to attach relevant proposal documents.
3.  Once submitted, the proposal is saved, and a new project is formally created in the system, ready to be assigned.

### 3. How a Task is Assigned to an Employee

This workflow is primarily handled by a **Project Manager** or a **Coordinator**.

1.  **Initiation:** The assigner navigates to the "Task Assign" page, typically for a specific project.
2.  **Form Fill-up:** They fill out a detailed task assignment form:
    - **Assign To (Primary):** Selects the main employee responsible for the task from a list of project members.
    - **Assign To (Secondary):** Can optionally add other employees as helpers.
    - **Activity:** Links the task to a pre-defined project activity (e.g., "Field Survey").
    - **Description:** Provides a detailed explanation of what needs to be done.
    - **Deadlines:** Sets a precise **Start Date/Time** and **End Date/Time**.
3.  **Submission:** The form is submitted, and the task data is saved to the database, linked to the assigned employee(s).
4.  **Employee View:** When the assigned **Employee** logs into the application, the new task appears on their personal dashboard or in their "Tasks" list. They can click on it to view all details and begin their work.

---

## 🚀 Getting Started

Follow these instructions to get the project running on your local machine.

### Prerequisites

- [Node.js](https://nodejs.org/en) (version 18.x or higher)
- [npm](https://www.npmjs.com/)

### 1. Installation

Clone the repository and install the project dependencies:

```bash
git clone <your-repository-url>
cd <project-directory>
npm install
```

### 2. Environment Variables

Create a `.env.local` file in the root of the project to store environment-specific variables.

```env
# Example: The base URL for your backend API
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080/api
```

### 3. Run the Development Server

Start the local development server. The application runs on port `3002`.

```bash
npm run dev
```

Open your browser and navigate to `http://localhost:3002` to see the application running.
