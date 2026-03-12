# Métodos de Autenticação - Guia Completo

## Comparação Rápida

| Método | Melhor Para | Stateless | Segurança | Complexidade |
|--------|-------------|-----------|-----------|--------------|
| Session Cookies | Web apps tradicionais | Não | Alta | Baixa |
| JWT | APIs, SPAs, Mobile | Sim | Média-Alta | Média |
| OAuth 2.0 | Login social, terceiros | Sim | Alta | Alta |
| OIDC | SSO, Identidade | Sim | Alta | Alta |
| API Keys | Serviços, B2B | Sim | Média | Baixa |
| Passkeys | Apps modernos | Sim | Muito Alta | Média |

---

## 1. Autenticação por Sessão (Session-based)

### Fluxo
```
Login → Validação → Cria Sessão → Cookie HTTP-Only → Validação a cada request
```

### Implementação Express + Redis

```javascript
const session = require('express-session');
const RedisStore = require('connect-redis');

app.use(session({
  store: new RedisStore({ url: process.env.REDIS_URL }),
  secret: process.env.SESSION_SECRET, // 32+ chars
  cookie: {
    httpOnly: true,
    secure: true,        // HTTPS only
    sameSite: 'strict',  // CSRF protection
    maxAge: 86400000     // 24h
  }
}));

// Login
app.post('/login', async (req, res) => {
  const user = await validateCredentials(req.body);
  if (!user) return res.status(401).json({ error: 'Invalid' });
  req.session.userId = user.id;
  res.json({ success: true });
});

// Middleware
const auth = (req, res, next) => {
  if (!req.session.userId) return res.status(401).end();
  next();
};
```

### Vantagens
- Revogação imediata (basta deletar do Redis)
- Cookies não acessíveis via JavaScript
- Proteção CSRF com sameSite

### Desvantagens
- Não funciona bem para APIs/mobile
- Requer armazenamento server-side
- Escalabilidade limitada

---

## 2. Autenticação JWT (JSON Web Token)

### Estrutura do Token
```
header.payload.signature
```

### Implementação

```javascript
const jwt = require('jsonwebtoken');

// Gerar tokens
function generateTokens(user) {
  const accessToken = jwt.sign(
    { userId: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '15m' }  // Curta duração
  );
  
  const refreshToken = jwt.sign(
    { userId: user.id, type: 'refresh' },
    process.env.REFRESH_SECRET,
    { expiresIn: '7d' }
  );
  
  return { accessToken, refreshToken };
}

// Middleware
function authMiddleware(req, res, next) {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (!token) return res.status(401).end();
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (e) {
    res.status(401).json({ error: 'Token inválido' });
  }
}

// Refresh token endpoint
app.post('/refresh', async (req, res) => {
  const { refreshToken } = req.body;
  
  // Verificar se está na blacklist (revogado)
  const revoked = await redis.get(`revoked:${refreshToken}`);
  if (revoked) return res.status(401).json({ error: 'Token revogado' });
  
  try {
    const decoded = jwt.verify(refreshToken, process.env.REFRESH_SECRET);
    const newAccessToken = jwt.sign(
      { userId: decoded.userId },
      process.env.JWT_SECRET,
      { expiresIn: '15m' }
    );
    res.json({ accessToken: newAccessToken });
  } catch (e) {
    res.status(401).json({ error: 'Refresh inválido' });
  }
});
```

### Boas Práticas JWT
- Access token curto (5-15 min)
- Refresh token longo (7-30 dias)
- Armazenar refresh token em banco/redis
- Implementar rotação de refresh tokens
- Nunca armazenar em localStorage (usar httpOnly cookie ou memory)

---

## 3. OAuth 2.0

### Fluxos (Grant Types)

| Grant Type | Uso |
|------------|-----|
| Authorization Code | Apps web/server-side |
| Authorization Code + PKCE | SPAs, Mobile |
| Client Credentials | Serviços machine-to-machine |
| Implicit (deprecated) | Não usar |

### Implementação com Google OAuth

```javascript
const { OAuth2Client } = require('google-auth-library');
const client = new OAuth2Client(CLIENT_ID, CLIENT_SECRET, REDIRECT_URI);

// Passo 1: Redirecionar para Google
app.get('/auth/google', (req, res) => {
  const url = client.generateAuthUrl({
    access_type: 'offline',
    scope: ['email', 'profile'],
    prompt: 'consent'
  });
  res.redirect(url);
});

// Passo 2: Callback
app.get('/auth/google/callback', async (req, res) => {
  const { code } = req.query;
  
  // Trocar code por tokens
  const { tokens } = await client.getToken(code);
  
  // Verificar id_token
  const ticket = await client.verifyIdToken({
    idToken: tokens.id_token,
    audience: CLIENT_ID
  });
  
  const payload = ticket.getPayload();
  // payload.email, payload.name, payload.picture
  
  // Criar sessão/JWT próprio
  const user = await findOrCreateUser(payload);
  const appTokens = generateTokens(user);
  
  res.redirect(`/auth/callback?token=${appTokens.accessToken}`);
});
```

---

## 4. Provedores OAuth Populares

### Configuração por Provedor

**Google**
```env
GOOGLE_CLIENT_ID=xxx.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-xxx
GOOGLE_REDIRECT_URI=https://app.com/auth/google/callback
```

**GitHub**
```env
GITHUB_CLIENT_ID=Iv1.xxx
GITHUB_CLIENT_SECRET=xxx
```

**Microsoft/Azure AD**
```env
AZURE_CLIENT_ID=xxx
AZURE_CLIENT_SECRET=xxx
AZURE_TENANT_ID=xxx  # ou 'common' para multi-tenant
```

---

## 5. API Keys

### Quando Usar
- APIs B2B/internas
- Serviços server-to-server
- Webhooks

### Implementação

```javascript
// Gerar API Key
function generateApiKey() {
  const prefix = 'sk_live_';  // ou 'sk_test_' para sandbox
  const key = crypto.randomBytes(32).toString('base64url');
  return prefix + key;
}

// Hash antes de armazenar
async function storeApiKey(userId, key) {
  const hash = await bcrypt.hash(key, 10);
  await db.apiKeys.create({
    userId,
    keyHash: hash,
    prefix: key.substring(0, 12),  // sk_live_abc
    lastUsed: null
  });
}

// Validar
async function validateApiKey(req, res, next) {
  const key = req.headers['x-api-key'];
  if (!key) return res.status(401).end();
  
  const stored = await db.apiKeys.findByPrefix(key.substring(0, 12));
  if (!stored) return res.status(401).end();
  
  const valid = await bcrypt.compare(key, stored.keyHash);
  if (!valid) return res.status(401).end();
  
  // Rate limiting por key
  const allowed = await rateLimiter.check(stored.userId);
  if (!allowed) return res.status(429).end();
  
  req.apiKey = stored;
  next();
}
```

---

## 6. MFA (Autenticação Multifator)

### Tipos

| Tipo | Segurança | Usabilidade |
|------|-----------|-------------|
| SMS | Baixa | Alta |
| Email | Média | Alta |
| App (TOTP) | Alta | Média |
| Hardware Key | Muito Alta | Baixa |

### TOTP Implementation (Google Authenticator)

```javascript
const speakeasy = require('speakeasy');
const qrcode = require('qrcode');

// Setup MFA
app.post('/mfa/setup', auth, async (req, res) => {
  const secret = speakeasy.generateSecret({
    name: `MyApp (${req.user.email})`,
    length: 20
  });
  
  // Salvar secret temporariamente
  await redis.setex(`mfa:setup:${req.user.id}`, 300, secret.base32);
  
  // Gerar QR Code
  const qr = await qrcode.toDataURL(secret.otpauth_url);
  res.json({ qr, secret: secret.base32 });
});

// Verificar e ativar
app.post('/mfa/verify', auth, async (req, res) => {
  const { code } = req.body;
  const secret = await redis.get(`mfa:setup:${req.user.id}`);
  
  const verified = speakeasy.totp.verify({
    secret,
    encoding: 'base32',
    token: code,
    window: 1  // Permite 1 step antes/depois
  });
  
  if (verified) {
    await db.users.update(req.user.id, { mfaSecret: secret, mfaEnabled: true });
    await redis.del(`mfa:setup:${req.user.id}`);
    res.json({ success: true });
  } else {
    res.status(400).json({ error: 'Código inválido' });
  }
});

// Middleware MFA
function requireMFA(req, res, next) {
  const { mfetCode } = req.body;
  const user = req.user;
  
  if (!user.mfaEnabled) return next();
  
  const verified = speakeasy.totp.verify({
    secret: user.mfaSecret,
    encoding: 'base32',
    token: mfetCode,
    window: 1
  });
  
  if (!verified) return res.status(401).json({ error: 'MFA required' });
  next();
}
```

---

## 7. Passkeys / WebAuthn (Recomendado)

### Vantagens
- Sem senhas
- Resistente a phishing
- Biometria ou dispositivo físico
- Padrão da indústria (Apple, Google, Microsoft)

### Implementação com SimpleWebAuthn

```javascript
const {
  generateRegistrationOptions,
  verifyRegistrationResponse,
  generateAuthenticationOptions,
  verifyAuthenticationResponse
} = require('@simplewebauthn/server');

// Registro - Passo 1: Gerar challenge
app.get('/passkey/register', auth, async (req, res) => {
  const user = req.user;
  
  const options = await generateRegistrationOptions({
    rpName: 'MyApp',
    rpID: 'myapp.com',
    userID: user.id,
    userName: user.email,
    attestationType: 'none',
    authenticatorSelection: {
      authenticatorAttachment: 'platform', // Touch ID, Face ID, Windows Hello
      userVerification: 'preferred'
    }
  });
  
  // Salvar challenge
  await redis.setex(`challenge:${user.id}`, 60, options.challenge);
  res.json(options);
});

// Registro - Passo 2: Verificar
app.post('/passkey/register', auth, async (req, res) => {
  const { credential } = req.body;
  const expectedChallenge = await redis.get(`challenge:${req.user.id}`);
  
  const verification = await verifyRegistrationResponse({
    credential,
    expectedChallenge,
    expectedOrigin: 'https://myapp.com',
    expectedRPID: 'myapp.com'
  });
  
  if (verification.verified) {
    await db.passkeys.create({
      userId: req.user.id,
      credentialID: verification.registrationInfo.credentialID,
      publicKey: verification.registrationInfo.credentialPublicKey,
      counter: verification.registrationInfo.counter
    });
    res.json({ verified: true });
  }
});

// Login com Passkey
app.post('/passkey/authenticate', async (req, res) => {
  const { credential } = req.body;
  
  const passkey = await db.passkeys.findByCredentialId(credential.id);
  if (!passkey) return res.status(401).end();
  
  const verification = await verifyAuthenticationResponse({
    credential,
    expectedChallenge: await redis.get(`auth_challenge:${passkey.userId}`),
    expectedOrigin: 'https://myapp.com',
    expectedRPID: 'myapp.com',
    authenticator: {
      credentialID: passkey.credentialID,
      credentialPublicKey: passkey.publicKey,
      counter: passkey.counter
    }
  });
  
  if (verification.verified) {
    const tokens = generateTokens({ id: passkey.userId });
    res.json(tokens);
  }
});
```

---

## 8. Checklist de Segurança

### Senhas
- [ ] Mínimo 12 caracteres
- [ ] bcrypt com cost >= 12 ou argon2
- [ ] Verificar vazamentos (haveibeenpwned API)
- [ ] Não expor se email existe em login esquecido

### Sessões
- [ ] Cookies httpOnly, secure, sameSite
- [ ] Regenerar ID após login
- [ ] Limitar sessões por usuário
- [ ] Logout em todos dispositivos

### Tokens
- [ ] Access token curto (15min)
- [ ] Refresh token com rotação
- [ ] JTI para revogação
- [ ] Não em localStorage

### Rate Limiting
```
/login:        5 req/min
/register:     3 req/hour
/password:     3 req/hour
/mfa/verify:   5 req/min
/api/*:        100 req/min (por key)
```

### Headers de Segurança
```
Content-Security-Policy: default-src 'self'
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
```

---

## 9. Recomendações por Cenário

### SPA (React, Vue)
```
Recomendado: JWT + Refresh Token + HttpOnly Cookie
Alternativa: Session (se backend monolítico)
```

### Mobile App
```
Recomendado: JWT + Secure Storage + Refresh Rotation
OAuth: Usar PKCE flow
```

### API B2B
```
Recomendado: API Keys + Rate Limiting + IP Whitelist
Alternativa: Client Credentials OAuth
```

### App Crítico (Financeiro, Saúde)
```
Obrigatório: MFA + Passkeys + Session Timeout Curto
+ Device Fingerprinting + Audit Logs
```

### SSO Enterprise
```
Recomendado: SAML 2.0 ou OIDC
Provedores: Okta, Auth0, Azure AD, Google Workspace
```

---

## 10. Provedores Managed (Recomendado)

Usar um provedor de identidade é mais seguro e economiza desenvolvimento:

| Provedor | Preço | Features |
|----------|-------|----------|
| Auth0 | Grátis até 7k MAU | Tudo incluso |
| Clerk | Grátis até 10k MAU | Ótimo para React |
| Supabase Auth | Grátis até 50k MAU | Integrado com DB |
| NextAuth.js | Grátis (self-hosted) | Para Next.js |
| AWS Cognito | Grátis até 50k MAU | AWS ecosystem |

### Exemplo com Clerk (React)

```javascript
// Setup
import { ClerkProvider, SignIn, useUser } from '@clerk/clerk-react';

function App() {
  return (
    <ClerkProvider publishableKey="pk_test_xxx">
      <Routes />
    </ClerkProvider>
  );
}

// Rota protegida
function ProtectedRoute() {
  const { isSignedIn, isLoaded } = useAuth();
  
  if (!isLoaded) return <Loading />;
  if (!isSignedIn) return <Navigate to="/sign-in" />;
  
  return <Outlet />;
}

// Acessar usuário
function Profile() {
  const { user } = useUser();
  return <h1>Olá, {user.firstName}!</h1>;
}
```

### Exemplo com Supabase

```javascript
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Login
const { data, error } = await supabase.auth.signInWithPassword({
  email: 'user@example.com',
  password: 'password'
});

// OAuth
const { data } = await supabase.auth.signInWithOAuth({
  provider: 'google'
});

// Listener
supabase.auth.onAuthStateChange((event, session) => {
  if (event === 'SIGNED_IN') console.log('User:', session.user);
});
```

---

## Resumo

Para novos projetos, recomendamos:

1. **Consumer App**: Clerk, Auth0 ou Supabase Auth
2. **B2B SaaS**: Auth0 ou Clerk com SSO
3. **API**: API Keys + JWT
4. **Enterprise**: SAML/OIDC via Okta/Azure AD

**Sempre implementar**: Rate limiting, HTTPS, MFA para contas sensíveis.
