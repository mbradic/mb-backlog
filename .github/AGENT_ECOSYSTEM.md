# Agent Ecosystem

## Overview

The **mb-backlog Agent Ecosystem** is a coordinated system of four specialized agents working within a defined hierarchy and handoff protocol. Each agent has a single, well-defined responsibility with minimal tool access, ensuring focus, maintainability, and predictable coordination.

### Design Principles

- **Single Responsibility**: One focused job per agent—avoid Swiss-army designs
- **Minimal Tools**: Include only what the role absolutely needs
- **Clear Boundaries**: Define constraints (what NOT to do) as explicitly as constraints (what TO do)
- **Keyword Discovery**: Descriptions include specific "Use when..." triggers for discoverability
- **Cloud-Ready**: No filesystem assumptions; all agents work in local and cloud deployments
- **Coordinated Handoffs**: Explicit receive/deliver relationships with timing expectations

---

## Agent Ecosystem Architecture

```mermaid
graph TB
    Owner["👤 OWNER<br/>Requirements & Approval"]

    ADM["🔍 Agent Definitions Manager<br/>Quality Assurance Layer"]
    PDM["📋 Product Documentation Manager<br/>Specification Authority"]
    WebUI["🎨 Web UI Specialist<br/>Design Authority"]
    NextJS["⚙️ Next.js Product Builder<br/>Implementation Engine"]

    Owner -->|Feature Requests| ADM
    Owner -->|Requirements| PDM
    ADM -->|Validates Definitions| Owner
    ADM -->|Quality Gate| PDM
    ADM -->|Quality Gate| WebUI
    ADM -->|Quality Gate| NextJS

    PDM -->|Spec Clarity| WebUI
    WebUI -->|Wireframes WF-*.html| NextJS
    NextJS -->|Implementation Details| WebUI
    WebUI -->|Validation Feedback| NextJS

    PDM -->|Specifications| NextJS
    NextJS -->|Clarification Requests| PDM

    NextJS -->|Completed Code| Owner
    WebUI -->|Validated Wireframes| Owner
    PDM -->|Review Results| Owner
    ADM -->|Improvement Recommendations| Owner

    style Owner fill:#fff3cd,stroke:#856404,stroke-width:2px
    style ADM fill:#cfe2ff,stroke:#084298,stroke-width:2px
    style PDM fill:#d1e7dd,stroke:#0f5132,stroke-width:2px
    style WebUI fill:#f8d7da,stroke:#842029,stroke-width:2px
    style NextJS fill:#e2e3e5,stroke:#383d41,stroke-width:2px
```

### Role Hierarchy

**1. Owner** (Top Level)

- Human user or parent workflow
- Makes strategic decisions and approves changes
- Owns the mb-backlog project backlog and requirements

**2. Agent Definitions Manager** (Quality Assurance Layer)

- Validates all agent definitions for focus, clarity, and best practices
- Acts as intermediary for agent ecosystem quality
- Ensures agents maintain their scope and constraints

**3. Product Documentation Manager** (Specification Authority)

- Owns FR-\*.html, TC-\*.html, and README.md quality and accuracy
- Ensures requirements are clear and unambiguous
- Provides specification clarification to other agents

**4. Web UI Specialist** (Design Authority)

- Owns WF-\*.html (wireframe) quality and alignment
- Validates implementation against wireframe specifications
- Ensures consistent UI/UX across the application

**5. Next.js Product Builder** (Implementation Engine)

- Owns source code implementation
- Transforms specifications into production-ready code
- Validates code against test cases and wireframes

---

## Detailed Agent Directory

| Agent                             | Role                  | Scope                                        | Tools                             | Key Responsibilities                                                                   |
| --------------------------------- | --------------------- | -------------------------------------------- | --------------------------------- | -------------------------------------------------------------------------------------- |
| **Agent Definitions Manager**     | Quality Assurance     | `.agent.md` files                            | read, edit, search, agent         | Review/create/improve agent definitions; validate YAML syntax; ensure best practices   |
| **Product Documentation Manager** | Spec Authority        | FR-\*.html, TC-\*.html, README.md, templates | read, edit, search, agent         | Audit documentation; identify gaps; propose improvements; ensure traceability          |
| **Web UI Specialist**             | Design Authority      | WF-\*.html, wireframe templates, styles.css  | vscode, read, edit, search, agent | Create/review wireframes; validate HTML/CSS; align with FR/TC; validate implementation |
| **Next.js Product Builder**       | Implementation Engine | Source code, components, app logic           | vscode, read, edit, search, agent | Scaffold projects; implement features; ensure type safety; validate against specs      |

---

## Coordination Workflow

### Phase 1: Requirements Definition

```
Owner → Product Documentation Manager
         (Functional Requirements)
            ↓
         Create FR-*.html specifications
            ↓
         Owner (Approval)
```

### Phase 2: Design Specification

```
Product Documentation Manager → Web UI Specialist
         (Requirements clarity)
            ↓
         Create WF-*.html wireframes
         Validate against FR + TC
            ↓
         Owner (Approval)
```

### Phase 3: Implementation

```
Web UI Specialist → Next.js Product Builder
  (Wireframe specs WF-*.html)
            ↓
      Implement components
      Follow specifications exactly
            ↓
         Send implementation details
            ↓
      Web UI Specialist (Validation)
            ↓
      Owner (Approval)
```

### Phase 4: Validation & Quality Gate

```
Agent Definitions Manager (Periodic reviews)
         ↓
    Validate ecosystem health
    Ensure agents maintain focus
    Recommend improvements
         ↓
      Owner (Strategic decisions)
```

---

## Handoff Protocol Reference

### Agent Definitions Manager Handoff

- **Receives from**: Owner
- **Delivers to**: Product Documentation Manager, Web UI Specialist, Next.js Product Builder, Owner
- **Timing**: On-demand for review/creation; periodic ecosystem audits
- **Validation**: All agent definitions pass best practices check

### Product Documentation Manager Handoff

- **Receives from**: Owner, Web UI Specialist, Next.js Product Builder
- **Delivers to**: Web UI Specialist, Next.js Product Builder, Owner
- **Timing**: Before design begins; on request for spec clarification
- **Validation**: Specifications are clear, complete, and unambiguous

### Web UI Specialist Handoff

- **Receives from**: Product Documentation Manager (requirements), Next.js Product Builder (implementation details)
- **Delivers to**: Next.js Product Builder (wireframes), Owner (validated wireframes)
- **Timing**: Wireframes BEFORE implementation; validation IMMEDIATELY AFTER implementation
- **Validation**: Implementation matches wireframe specs exactly; CSS classes follow conventions

### Next.js Product Builder Handoff

- **Receives from**: Web UI Specialist (wireframes), Product Documentation Manager (specs), Owner (features)
- **Delivers to**: Web UI Specialist (implementation details), Owner (code)
- **Timing**: After wireframes ready; implementation details sent immediately after completion
- **Validation**: Code passes TypeScript; matches test cases; aligns with wireframes

---

## Timing & Coordination Expectations

### Critical Path (Feature Implementation)

```
Day 1:  Owner → Product Documentation Manager (requires specs)
        PDM reviews/creates FR-*.html + TC-*.html

Day 1:  Product Documentation Manager → Owner (specifications ready)
        Owner approves

Day 1:  Owner → Web UI Specialist (design wireframes)

Day 1:  Web UI Specialist creates WF-*.html
        Validates against FR + TC

Day 2:  Web UI Specialist → Next.js Product Builder (wireframes ready)

Day 2:  Next.js Product Builder implements

Day 2:  Next.js Product Builder → Web UI Specialist (implementation details)

Day 2:  Web UI Specialist validates (24hr SLA)

Day 3:  Web UI Specialist → Owner (validated/approved)
```

### Response Times

- **Agent Definitions Manager**: 24 hours for reviews (on-demand)
- **Product Documentation Manager**: 24 hours for spec clarification; 48 hours for comprehensive audits
- **Web UI Specialist**: 48 hours for wireframe creation; 24 hours for implementation validation
- **Next.js Product Builder**: 24-48 hours depending on feature complexity

---

## Constraint Enforcement

### Agent Definitions Manager

- ✅ DO review `.agent.md` files; validate syntax; suggest improvements
- ✅ DO maintain best practices documentation
- ❌ DO NOT create agents for general programming tasks
- ❌ DO NOT allow agents to duplicate default capabilities

### Product Documentation Manager

- ✅ DO audit FR/TC/WF documents; identify gaps; suggest improvements
- ✅ DO validate specification traceability
- ❌ DO NOT implement application code
- ❌ DO NOT modify wireframes or source code

### Web UI Specialist

- ✅ DO create/review wireframes; validate against requirements
- ✅ DO validate implementation against wireframe specs
- ❌ DO NOT implement application logic or source code
- ❌ DO NOT modify FR/TC specifications

### Next.js Product Builder

- ✅ DO implement features following specifications exactly
- ✅ DO validate against test cases and wireframes
- ❌ DO NOT modify specifications or wireframes
- ❌ DO NOT create documentation or agents

---

## Escalation Path

If coordination breaks down or ambiguities arise:

1. **First Level**: Contact the relevant specialist agent directly (e.g., ask Product Documentation Manager for spec clarity)
2. **Second Level**: Escalate to Agent Definitions Manager for scope/boundary review
3. **Third Level**: Escalate to Owner for strategic decision/approval
4. **Fourth Level**: Update AGENT_ECOSYSTEM.md and agent definitions to prevent recurrence

### Common Escalation Scenarios

| Scenario                               | Escalation Path                                                         |
| -------------------------------------- | ----------------------------------------------------------------------- |
| Spec ambiguity blocks implementation   | Next.js Builder → PDM (clarification); if unresolved → Owner            |
| Wireframe doesn't match requirements   | Web UI Specialist ↔ PDM (alignment); if unresolved → Owner              |
| Implementation doesn't match wireframe | Web UI Specialist → Next.js Builder (correction); if unresolved → Owner |
| Agent scope creep or tool bloat        | Agent Definitions Manager (review); propose changes → Owner             |
| Coordination timing issues             | Agent Definitions Manager (workflow optimization); → Owner              |

---

## Success Metrics

### For Individual Agents

- ✅ Agent completes assigned work within SLA
- ✅ Agent's output passes validation from next agent in chain
- ✅ Agent maintains focus (no scope creep)
- ✅ Agent's constraints are respected

### For Ecosystem

- ✅ All specifications are clear and unambiguous
- ✅ All wireframes align with specifications
- ✅ All implementations match wireframes exactly
- ✅ No ambiguities or rework required
- ✅ All handoffs occur on time
- ✅ Zero escalations due to unclear agent roles

---

## Related Documentation

- **Agent Files**: See `.github/agents/` folder for individual agent definitions
- **Project Requirements**: See `README.md` for project scope and vision
- **Specifications**: See `specification/` folder for FR, TC, and WF documents
- **Project Iteration**: See `README.md` Section "Project Iteration" for current workflow steps

---

## Governance & Updates

This document serves as the **single source of truth** for agent ecosystem architecture, coordination patterns, and best practices.

### Update Process

1. Identify need for change (process improvement, new agent, constraint update, timing adjustment)
2. Escalate to Agent Definitions Manager for review
3. Propose changes in writing with rationale
4. Get Owner approval
5. Update `.github/AGENT_ECOSYSTEM.md` and affected agent files
6. Communicate changes to all agents

### Version History

- **v1.0** — Initial ecosystem definition (2026-07-06)
