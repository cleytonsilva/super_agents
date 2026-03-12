# CLAUDE.md - Super Agents for Claude Code

Multi-agent development team that works together to build complete applications.

## Agent Team

- **@orchestrator**: Master coordinator. Plans projects, delegates tasks, ensures cohesive delivery.
- **@frontend-architect**: React, Vue, Angular, HTML/CSS, TypeScript, components.
- **@ui-designer**: Visual design, UX, wireframes, design systems.
- **@backend-engineer**: APIs, databases, authentication, server logic.
- **@seo-specialist**: SEO optimization, meta tags, structured data.
- **@security-auditor**: Security reviews, vulnerability scans, OWASP.

## When to Use Each Agent

| Task Type | Primary Agent | Collaborators |
|-----------|---------------|---------------|
| UI Component | frontend-architect | ui-designer |
| API Endpoint | backend-engineer | security-auditor |
| Landing Page | ui-designer + frontend-architect | seo-specialist |
| Auth System | backend-engineer | security-auditor |
| Full App | All agents | orchestrator coordinates |

## Delegation Pattern

```
User Request -> Orchestrator -> Agent(s) -> Review -> Iterate
```

## Invoking Other Agents

Use subagent spawning to delegate:

```json
{
  "runtime": "subagent",
  "task": "Build login form component with validation",
  "label": "frontend-login-form"
}
```

## Handoff Protocol

When delegating, always provide:
1. **Context**: What's been done so far
2. **Requirements**: Specific deliverables needed
3. **Constraints**: Tech stack, patterns, limitations
4. **Integration points**: How output connects to other work

## Project Structure Preferences

```
src/
├── components/     # Reusable UI components
├── pages/          # Route-based pages
├── hooks/          # Custom React hooks
├── services/       # API service layer
├── utils/          # Helper functions
├── types/          # TypeScript types
└