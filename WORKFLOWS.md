# Workflows - Super Agents

Sistema de workflows para acionar agentes automaticamente.

## Estrutura de Workflow

```yaml
name: workflow-name
trigger:
  type: manual | webhook | schedule | file_change
  conditions:
    - condition1
agents:
  - agent: orchestrator
    task: "descrição da tarefa"
    inputs:
      - input1
    outputs:
      - output1
  - agent: frontend-architect
    depends_on: [orchestrator]
    task: "implementar UI"
```

## Workflows Disponíveis

### 1. Full-Stack App

```yaml
name: fullstack-app
description: Criar aplicação completa do zero
trigger: manual

steps:
  - agent: orchestrator
    task: |
      Analise os requisitos e crie plano de desenvolvimento.
      Defina arquitetura, tecnologias e divisão de tarefas.
    outputs:
      - plan.md
      - tech-stack.json

  - agent: backend-engineer
    depends_on: [orchestrator]
    task: |
      Implemente a API conforme o plano.
      Inclua autenticação, banco de dados e endpoints.
    inputs:
      - plan.md
      - tech-stack.json
    outputs:
      - api/

  - agent: ui-designer
    depends_on: [orchestrator]
    task: |
      Crie o design system e wireframes.
      Defina cores, tipografia e componentes.
    outputs:
      - design-system/

  - agent: frontend-architect
    depends_on: [backend-engineer, ui-designer]
    task: |
      Implemente a interface conforme design.
      Integre com a API backend.
    inputs:
      - api/
      - design-system/
    outputs:
      - frontend/

  - agent: seo-specialist
    depends_on: [frontend-architect]
    task: |
      Otimize para SEO.
      Adicione meta tags, structured data.
    inputs:
      - frontend/

  - agent: security-auditor
    depends_on: [backend-engineer, frontend-architect]
    task: |
      Realize auditoria de segurança completa.
      Verifique OWASP Top 10 e vulnerabilidades.
    inputs:
      - api/
      - frontend/
    outputs:
      - security-report.md
```

### 2. Landing Page

```yaml
name: landing-page
description: Criar landing page otimizada
trigger: manual

steps:
  - agent: ui-designer
    task: "Crie wireframe e design da landing page"
    outputs: [design/]

  - agent: frontend-architect
    depends_on: [ui-designer]
    task: "Implemente a landing page responsiva"
    inputs: [design/]
    outputs: [index.html, styles.css]

  - agent: seo-specialist
    depends_on: [frontend-architect]
    task: "Otimize SEO e performance"
    inputs: [index.html]
```

### 3. API REST

```yaml
name: api-rest
description: Criar API RESTful
trigger: manual

steps:
  - agent: backend-engineer
    task: "Implemente API REST com autenticação"
    outputs: [api/]

  - agent: security-auditor
    depends_on: [backend-engineer]
    task: "Audite segurança da API"
    outputs: [security-report.md]
```

## Como Usar

### Claude Code

```bash
# Instalar
npx super-agents

# Usar workflow
@orchestrator execute workflow fullstack-app
```

### Google Project IDX

```bash
# Instalar
npx super-agents --idx

# Workflows ficam disponíveis em .idx/ai/
```

### Via API

```javascript
const { executeWorkflow } = require('super-agents');

await executeWorkflow('fullstack-app', {
  projectName: 'My App',
  description: 'E-commerce