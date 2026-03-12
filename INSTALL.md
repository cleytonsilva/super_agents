# Instalação - Super Agents

## Opções de Instalação

### 1. Claude Code

**Via Plugin Marketplace:**
```bash
/plugin marketplace add openclaw/super-agents
/plugin install super-agents-fullstack@super-agents
```

**Via NPX:**
```bash
npx super-agents
```

**Manual:**
```bash
# Clonar
git clone https://github.com/openclaw/super-agents.git

# Copiar skills para diretório do Claude
cp -r super-agents/skills/* ~/.config/claude/skills/  # Linux/Mac
# ou
xcopy super-agents\skills\* %APPDATA%\Claude\skills\ /E  # Windows
```

### 2. Google Project IDX

**Via NPX:**
```bash
npx super-agents --idx
```

**Manual:**
1. Crie a pasta `.idx/ai/` na raiz do projeto
2. Copie `instructions.md` para `.idx/ai/`
3. Reinicie o Project IDX

**Estrutura resultante:**
```
project/
├── .idx/
│   └── ai/
│       ├── instructions.md    # Instruções dos agentes
│       └── prompts/           # Prompts customizados (opcional)
└── ...
```

### 3. VS Code + Copilot

```bash
# Criar arquivo de instruções
mkdir -p .github
npx super-agents --copilot
```

Isso cria `.github/copilot-instructions.md` com as diretrizes dos agentes.

### 4. Cursor IDE

```bash
npx super-agents --cursor
```

Cria `.cursorrules` na raiz do projeto.

### 5. Zed Editor

```bash
npx super-agents --zed
```

Configura em `.zed/settings.json`.

---

## Uso por Plataforma

### Claude Code

```
@orchestrator crie um app de e-commerce
@frontend-architect implemente o componente de checkout
@backend-engineer crie API de autenticação
@ui-designer crie o design system
@seo-specialist otimize para buscadores
@security-auditor verifique vulnerabilidades
```

### Google Project IDX

No chat do IDX, digite:
```
Use o agente orchestrator para criar um plano de desenvolvimento
```

Ou nos comentários do código:
```
// @frontend-architect: implemente este componente
```

### Via Workflow

```bash
# Executar workflow completo
npx super-agents run fullstack-app --name "Meu App"

# Workflow específico
npx super-agents run api-rest --port 3000
npx super-agents run landing-page --theme dark
```

---

## Variáveis de Ambiente

```env
# Opcional - para orquestração avançada
SUPER_AGENTS_LOG_LEVEL=info
SUPER_AGENTS_WORKFLOW_DIR=./workflows
```

---

## Estrutura Final

```
super-agents/
├── skills/
│   ├── orchestrator/SKILL.md
│   ├── frontend-architect/SKILL.md
│   ├── ui-designer/SKILL.md
│   ├── backend-engineer/SKILL.md
│   ├── seo-specialist/SKILL.md
│   └── security-auditor/SKILL.md
├── references/
│   └── AUTHENTICATION.md
├── workflows/
│   └── workflows.json
├── bin/
│   └── install.js
├── marketplace.json
├── package.json
├── INSTALL.md
├── WORKFLOWS.md
└── README.md
```