# mb-backlog

My personal app for maintaining my personal backlog

## Summary

**mb-backlog** is an application for managing a personal backlog of tasks. Each authenticated user has a private task list.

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
- Email and password authentication and private task lists

**Out of Scope:**

- Role-based access control
- Multi-user collaboration and team features
- Advanced project management capabilities
- Third-party integrations and external system connections

### Target Users

- **User:** A person who needs to manage tasks in a centralized location.

## Data structures

### Task

- **code**: An identifier unique to the user's tasks (string, required)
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

Next.js client application using Supabase Authentication and a PostgreSQL database. Row-level security restricts task reads and writes to the authenticated owner.

### Technology Stack

| Layer    | Technology             | Version          | Justification                                |
| -------- | ---------------------- | ---------------- | -------------------------------------------- |
| Frontend | React with Next.js     | 16+              | Modern framework with TypeScript type safety |
| Backend  | Next.js                | 16+              | Modern framework with TypeScript type safety |
| Database | Supabase PostgreSQL    | Hosted           | Per-user task storage and row-level security |
| Language | TypeScript             | 6+               | Type-safe implementation and development     |

---

### API Specifications

The browser uses the Supabase API with the signed-in user's session.

### Integration Points

Supabase provides authentication and task storage.

## Environments

### Development

1. Create a Supabase project and run `supabase/schema.sql` in its SQL editor. The row-level security policy is required; do not disable it.
2. Enable email/password authentication in Supabase. Configure the site URL and allowed redirect URLs for your deployment in Supabase Authentication settings. If email confirmation is enabled, users must confirm their email before signing in.
3. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` to the project URL and **anon/publishable** key in `.env.local`. Never use the service-role or secret key in the browser.
4. Run `npm install` and `npm run dev`. These public environment variables must also be present when building the app for deployment.

Tasks previously saved in browser localStorage are not automatically imported or deleted: the app cannot determine who owns them. Users can inspect or export the `mb-backlog-tasks` entry in their browser's developer tools and recreate their own tasks after signing in.

### Staging

ZDENKA-THINK computer - Windows 10 Pro, IIS, default website

### Production

REZA-ACER computer - Windows 11 Home, IIS, default website

### Render

1. In Render, create a **Blueprint** and connect this repository.
2. Configure `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` on the service and deploy the `mb-backlog` web service defined in `render.yaml`. Set up the database and authentication as described above before using the app.
3. Open the service URL after the deployment finishes.

Tasks are stored in Supabase and are available across browsers and devices after signing in.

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