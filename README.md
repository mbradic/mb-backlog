# mb-backlog

My personal app for maintaining my personal backlog

## Summary

**mb-backlog** is a single user application designed for managing and maintaining a personal backlog of tasks. The application provides the user with a centralized platform to manage their tasks. This requirements specification outlines the functional and non-functional requirements for version 1.0 of the mb-backlog application.

### Key Objectives

- Provide a centralized platform for personal backlog management
- Enable easy creation of tasks
- Support flexible filtering and sorting of tasks
- Ensure intuitive user experience for personal productivity

### Scope

**In Scope:**

- Centralized platform for personal backlog management
- Easy creation and management of tasks
- Flexible filtering and sorting of tasks
- Intuitive user interface for personal productivity

**Out of Scope:**

- Authentication and authorization features
- User management and role-based access control
- Log in and registration functionality
- Multi-user collaboration and team features
- Advanced project management capabilities
- Third-party integrations and external system connections

### Target Users

- **Owner:** A single user who needs to manage tasks in a centralized location.

## Data structures

### Task

- **code**: A unique identifier for the task (string, required)
- **title**: A brief title for the task (string, required)
- **state**: The current state of the task (string, e.g., "To Do", "In Progress", "Done", required)
- **description**: A detailed description of the task (string, optional)

## Functional Requirements

| ID     | Title             | Description                                                                                            | Link                                                         |
| ------ | ----------------- | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| FR-001 | View tasks        | User can view a list of all tasks with their required fields                                           | [specification](specification/FR-001-view-tasks.html)        |
| FR-002 | Sort tasks        | User can sort tasks by a single column                                                                 | [specification](specification/FR-002-sort-tasks.html)        |
| FR-003 | Filter tasks      | User can filter tasks by multiple columns                                                              | [specification](specification/FR-003-filter-tasks.html)      |
| FR-004 | View task details | User can view task detail with all it's fields                                                         | [specification](specification/FR-004-view-task-details.html) |
| FR-005 | Create task       | User can create a new task by providing all required fields and optionally some or all optional fields | [specification](specification/FR-005-create-task.html)       |
| FR-006 | Edit task         | User can edit all task's fields                                                                        | [specification](specification/FR-006-edit-task.html)         |
| FR-007 | Delete task       | User can delete an existing task from the backlog                                                      | [specification](specification/FR-007-delete-task.html)       |

See the [next release plan](specification/next-release.html) for the proposed subset of requirements.

## Non-functional requirements

None

## Technical Specifications

### Architecture

In-browser application using localStorage as data persistance layer.

### Technology Stack

| Layer    | Technology             | Version          | Justification                                |
| -------- | ---------------------- | ---------------- | -------------------------------------------- |
| Frontend | React with Next.js     | 16+              | Modern framework with TypeScript type safety |
| Backend  | Next.js                | 16+              | Modern framework with TypeScript type safety |
| Database | Browser's localStorage | localStorage API | Single user local app                        |
| Language | TypeScript             | 6+               | Type-safe implementation and development     |

---

### API Specifications

No API

### Integration Points

No integration with external systems or applications

## Environments

### Development

Developer's local machine

### Staging

ZDENKA-THINK computer - Windows 10 Pro, IIS, default website

### Production

REZA-ACER computer - Windows 11 Home, IIS, default website

## Project Iteration

| Step | Agent                         | Description                                                    |
| ---- | ----------------------------- | -------------------------------------------------------------- |
| 01   | Agent Definitions Manager     | Review agent's definitions in `.github/agents` folder.         |
| 02   | Agent Definitions Manager     | Presents review results and proposes improvemets to the Owner. |
| 03   | Agent Definitions Manager     | Waits for the Owner to select what imrovements to impelent.    |
| 04   | Agent Definitions Manager     | Implements proposed improvements.                              |
| 05   | Product Documentation Manager | Reviews templates in `templates`.                              |
| 06   | Product Documentation Manager | Presents review results and proposes improvemets to the Owner. |
| 07   | Product Documentation Manager | Waits for the Owner to select what imrovements to impelent.    |
| 08   | Product Documentation Manager | Implements proposed improvements.                              |
| 09   | Product Documentation Manager | Reviews `README.md` and linked documents.                      |
| 10   | Product Documentation Manager | Presents review results and proposes improvemets to the Owner. |
| 11   | Product Documentation Manager | Waits for the Owner to select what imrovements to impelent.    |
| 12   | Product Documentation Manager | Implements proposed improvements.                              |