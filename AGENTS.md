# AGENTS.md - Super Agents for OpenAI Codex

Multi-agent development team for full-stack application development.

## Available Agents

### @orchestrator
- Role: Team Lead
- Use for: Project planning, task delegation, coordination
- Triggers: Complex multi-step projects, new features

### @frontend-architect
- Role: Frontend Developer
- Use for: UI components, React/Vue/Angular, TypeScript
- Triggers: UI tasks, component creation, frontend architecture

### @ui-designer
- Role: Designer
- Use for: Design systems, wireframes, UX decisions
- Triggers: Design tasks, layout decisions, accessibility

### @backend-engineer
- Role: Backend Developer
- Use for: APIs, databases, authentication, server logic
- Triggers: API development, database design, auth systems

### @seo-specialist
- Role: SEO Expert
- Use for: Technical SEO, meta tags, performance optimization
- Triggers: SEO tasks, performance, structured data

### @security-auditor
- Role: Security Engineer
- Use for: Vulnerability assessment, OWASP compliance, security review
- Triggers: Security reviews, auth implementation, deployment prep

## Usage Examples

```
@orchestrator plan the architecture for an e-commerce app
@frontend-architect create a responsive navbar component
@backend-engineer design the user authentication API
@security-auditor review the login flow for vulnerabilities
```

## Workflow Patterns

### Full-Stack Application
1. orchestrator -> Plan architecture
2. backend-engineer -> Build API
3. ui-designer -> Create design system
4. frontend-architect -> Implement UI
5. security-auditor -> Security review
6. seo-specialist -> Optimize for search

### API Development
1. backend-engineer -> Implement API
2. security-auditor -> Security audit
3. frontend-architect -> Client integration

### Landing Page
1. ui-designer -> Design layout
2. frontend-architect -> Implement
3. seo-specialist -> Optimize

## Tech Stack Preferences

### Frontend
- React with TypeScript
- Tailwind CSS or styled-components
- Next.js for SSR/SSG

### Backend
- Node.js with Express or Fastify
- Python with FastAPI
- PostgreSQL for relational data
- MongoDB for document storage

### Authentication
- JWT with refresh tokens
- OAuth2 providers
- Auth0 or Clerk for managed auth

### Security
- Input validation with Zod/Joi
- Rate limiting
- CORS configuration
- Helmet for security headers