# Super Agents

**A coordinated team of AI agents working together to build complete applications.**

Multi-agent development framework with specialized agents for full-stack development, security, design, and SEO. Compatible with Claude Code, Cursor, GitHub Copilot, OpenAI Codex, and Google Antigravity.

---

## Agents

| Agent | Role | Specialization |
|-------|------|----------------|
| **@orchestrator** | Team Lead | Coordinates all agents, plans projects |
| **@frontend-architect** | Frontend Dev | React, Vue, Angular, TypeScript, CSS |
| **@ui-designer** | Designer | UX/UI, design systems, accessibility |
| **@backend-engineer** | Backend Dev | APIs, databases, authentication |
| **@seo-specialist** | SEO Expert | Technical SEO, meta tags, performance |
| **@security-auditor** | Security Engineer | Vulnerability assessment, OWASP |

---

## Quick Start

```
User Request -> @orchestrator -> Plans & Delegates -> Agents Execute -> Review & Deliver
```

### Example Workflows

**Building a Landing Page:**
1. @ui-designer - Wireframes & design
2. @frontend-architect - Implementation
3. @seo-specialist - Meta tags & structured data
4. @security-auditor - Final review

**Building an API:**
1. @backend-engineer - API design & implementation
2. @security-auditor - Security review
3. @frontend-architect - Client integration

**Building a Full App:**
1. @orchestrator - Project plan
2. @backend-engineer - Database & API
3. @ui-designer - Design system
4. @frontend-architect - UI implementation
5. @security-auditor - Security review
6. @seo-specialist - SEO optimization

---

## Installation

Choose your platform:

### Claude Code
```bash
# Copy CLAUDE.md to your project root
cp CLAUDE.md /path/to/your/project/CLAUDE.md

# Or copy the skills directory
cp -r skills/ /path/to/your/project/.claude/skills/
```

### Cursor
```bash
# Copy .cursorrules to your project root
cp .cursorrules /path/to/your/project/.cursorrules
```

### GitHub Copilot
```bash
# Copy instructions to .github folder
mkdir -p /path/to/your/project/.github
cp .github/instructions.md /path/to/your/project/.github/instructions.md
```

### OpenAI Codex
```bash
# Copy AGENTS.md to your project root
cp AGENTS.md /path/to/your/project/AGENTS.md
```

### Google Antigravity
Copy the `skills/` directory to your Antigravity project's skills folder.

---

## Usage

### Invoking Agents

```
@orchestrator create an e-commerce app with user authentication
@frontend-architect implement the checkout component
@backend-engineer create the authentication API
@ui-designer design the dashboard layout
@seo-specialist optimize for search engines
@security-auditor review for vulnerabilities
```

### Agent Communication

Agents can invoke each other via subagent spawning:

```json
{
  "runtime": "subagent",
  "task": "Build login form with validation",
  "label": "frontend-task"
}
```

---

## File Structure

```
super-agents/
├── README.md              # This file
├── INSTALL.md             # Detailed installation guide
├── CLAUDE.md              # Claude Code instructions
├── AGENTS.md              # OpenAI Codex instructions
├── .cursorrules           # Cursor IDE rules
├── .github/
│   └── instructions.md    # GitHub Copilot instructions
├── marketplace.json       # Plugin marketplace metadata
├── package.json           # NPM package config
├── skills/
│   ├── orchestrator/
│   │   └── SKILL.md
│   ├── frontend-architect/
│   │   └── SKILL.md
│   ├── ui-designer/
│   │   └── SKILL.md
│   ├── backend-engineer/
│   │   └── SKILL.md
│   ├── seo-specialist/
│   │   └── SKILL.md
│   └── security-auditor/
│       └── SKILL.md
├── workflows/
│   └── workflows.json
├── references/
│   └── AUTHENTICATION.md
└── bin/
    ├── install.js
    └── postinstall.js
```

---

## Workflows

Pre-defined workflows for common tasks:

| Workflow | Description | Agents |
|----------|-------------|--------|
| `fullstack-app` | Complete application from scratch | All agents |
| `landing-page` | Optimized landing page | UI + Frontend + SEO |
| `api-rest` | REST API with authentication | Backend + Security |
| `code-review` | Security and code review | Security + Backend + Frontend |

---

## License

MIT License - See LICENSE file for details.

---

## Contributing

Contributions are welcome! Please read our contributing guidelines before submitting PRs.

---

## Based On

Inspired by [anthropics/skills](https://github.com/anthropics/skills) patterns and best practices.   └── SKILL.md
│   ├── frontend-architect/
│   │