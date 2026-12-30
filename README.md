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

See the [Product Backlog](specification/product-backlog.md) for functional requirements and their specifications.

See the [next release plan](specification/next-release.md) for the proposed subset of requirements.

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

### Render

1. In Render, create a **Blueprint** and connect this repository.
2. Deploy the `mb-backlog` web service defined in `render.yaml`.
3. Open the service URL after the deployment finishes.

Tasks remain in the browser's localStorage, not on Render. They are not shared
between browsers or devices and can be lost if browser storage is cleared.
The hosted app does not provide authentication.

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