#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const os = require('os');

const COLORS = { reset: '\x1b[0m', green: '\x1b[32m', cyan: '\x1b[36m', yellow: '\x1b[33m' };
const log = (m, c = 'reset') => console.log(`${COLORS[c] || ''}${m}${COLORS.reset}`);

function getClaudeConfigDir() {
  const home = os.homedir();
  if (os.platform() === 'win32') return path.join(home, 'AppData', 'Roaming', 'Claude');
  if (os.platform() === 'darwin') return path.join(home, 'Library', 'Application Support', 'Claude');
  return path.join(home, '.config', 'claude');
}

function copyDir(src, dest) {
  if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, e.name), d = path.join(dest, e.name);
    e.isDirectory() ? copyDir(s, d) : fs.copyFileSync(s, d);
  }
}

function install() {
  log('\n🚀 Super Agents Installer\n', 'cyan');
  
  const skillsDir = path.join(getClaudeConfigDir(), 'skills');
  const sourceSkills = path.join(__dirname, '..', 'skills');
  
  if (!fs.existsSync(skillsDir)) fs.mkdirSync(skillsDir, { recursive: true });
  
  const skills = ['orchestrator', 'frontend-architect', 'ui-designer', 'backend-engineer', 'seo-specialist', 'security-auditor'];
  let installed = 0;
  
  for (const skill of skills) {
    const src = path.join(sourceSkills, skill);
    const dest = path.join(skillsDir, skill);
    if (fs.existsSync(src)) {
      copyDir(src, dest);
      installed++;
      log(`  ✅ ${skill}`, 'green');
    }
  }
  
  log(`\n✨ ${installed} skills instaladas em: ${skillsDir}\n`, 'cyan');
  log('📖 Use no Claude Code: @orchestrator, @frontend-architect, etc.\n');
}

function installForProjectIdx() {
  log('\n📦 Instalando para Google Project IDX...\n', 'cyan');
  
  const idxDir = path.join(process.cwd(), '.idx');
  const aiDir = path.join(idxDir, 'ai');
  
  if (!fs.existsSync(aiDir)) fs.mkdirSync(aiDir, { recursive: true });
  
  // Criar instruções customizadas
  const instructionsPath = path.join(aiDir, 'instructions.md');
  const skills = ['orchestrator', 'frontend-architect', 'ui-designer', 'backend-engineer', 'seo-specialist', 'security-auditor'];
  
  let content = '# Super Agents - Instruções Customizadas\n\n';
  content += 'Este projeto utiliza uma equipe de agentes especializados.\n\n';
  
  for (const skill of skills) {
    const skillPath = path.join(__dirname, '..', 'skills', skill, 'SKILL.md');
    if (fs.existsSync(skillPath)) {
      const skillContent = fs.readFileSync(skillPath, 'utf8');
      const desc = skillContent.match(/description: (.+)/)?.[1] || '';
      content += `## @${skill}\n${desc}\n\n`;
    }
  }
  
  fs.writeFileSync(instructionsPath, content);
  log(`  ✅ Instruções criadas em .idx/ai/instructions.md`, 'green');
  log('\n reinicie o Project IDX para ativar.\n');
}

const args = process.argv.slice(2);
if (args.includes('--idx') || args.includes('--project-idx')) {
  installForProjectIdx();
} else {
  install();