# Super Agents - GitHub Copilot Instructions

## Project Context

This project uses a multi-agent development approach with specialized agents for different domains.

## Agents

### @orchestrator
Team lead for project coordination and planning.

### @frontend-architect
Frontend development: React, Vue, Angular, TypeScript, CSS.

### @ui-designer
Design: UX/UI, wireframes, design systems, accessibility.

### @backend-engineer
Backend development: APIs, databases, authentication, server logic.

### @seo-specialist
SEO optimization: technical SEO, meta tags, performance, structured data.

### @security-auditor
Security: vulnerability assessment, OWASP compliance, security reviews.

## Code Conventions

### TypeScript/JavaScript
- Use TypeScript for new files
- Functional components with hooks for React
- Prefer const over let
- Use async/await over .then()

### API Design
- RESTful conventions
- JSON responses
- Proper HTTP status codes
- Input validation

### Security
- Never commit secrets
- Validate all inputs
- Use parameterized queries
- Implement rate limiting

### Testing
- Unit tests for utilities
- Integration tests for APIs
- E2E tests for critical paths