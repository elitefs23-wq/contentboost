import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-this';

app.use(cors());
app.use(express.json());

// Simulación de BD
const users = new Map();
const content = new Map();
let contentId = 1;

// Middleware de autenticación
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.sendStatus(401);
  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

// POST /api/auth/register
app.post('/api/auth/register', (req, res) => {
  try {
    const { email, password, name } = req.body;
    if (users.has(email)) {
      return res.status(400).json({ error: 'Email ya registrado' });
    }
    const hashedPassword = password; // Simulación - en producción usar bcrypt
    const user = {
      id: Date.now(),
      email,
      password: hashedPassword,
      name,
      plan: 'free',
      createdAt: new Date()
    };
    users.set(email, user);
    const token = jwt.sign({ id: user.id, email }, JWT_SECRET);
    res.json({ token, user: { id: user.id, email, name } });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/auth/login
app.post('/api/auth/login', (req, res) => {
  try {
    const { email, password } = req.body;
    const user = users.get(email);
    if (!user) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }
    const validPassword = password === user.password; // Simulación
    if (!validPassword) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }
    const token = jwt.sign({ id: user.id, email }, JWT_SECRET);
    res.json({ token, user: { id: user.id, email, name: user.name } });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/content/generate
app.post('/api/content/generate', authenticateToken, (req, res) => {
  try {
    const { type, input } = req.body;
    const user = Array.from(users.values()).find(u => u.id === req.user.id);
    if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });

    const generatedContent = `Contenido generado para: ${input.topic || input.product || input.subject}\n\nEste es contenido de ejemplo. Conecta OpenAI para generar contenido real.`;
    
    const contentEntry = {
      id: contentId++,
      userId: user.id,
      type,
      input,
      output: generatedContent,
      createdAt: new Date()
    };
    content.set(contentEntry.id, contentEntry);
    res.json(contentEntry);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/content/history
app.get('/api/content/history', authenticateToken, (req, res) => {
  try {
    const user = Array.from(users.values()).find(u => u.id === req.user.id);
    const userContent = Array.from(content.values())
      .filter(c => c.userId === user.id)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    res.json(userContent);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/subscription/current
app.get('/api/subscription/current', authenticateToken, (req, res) => {
  try {
    const user = Array.from(users.values()).find(u => u.id === req.user.id);
    res.json({ plan: user.plan, status: 'active' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/subscription/upgrade
app.post('/api/subscription/upgrade', authenticateToken, (req, res) => {
  try {
    const { plan } = req.body;
    const user = Array.from(users.values()).find(u => u.id === req.user.id);
    user.plan = plan;
    res.json({ message: 'Suscripción actualizada', plan });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/plans
app.get('/api/plans', (req, res) => {
  res.json([
    { id: 'basic', name: 'Básico', price: 29, features: ['100 generaciones/mes', '3 tipos'] },
    { id: 'professional', name: 'Profesional', price: 99, features: ['500 generaciones/mes', '6 tipos'] },
    { id: 'enterprise', name: 'Empresarial', price: 299, features: ['Ilimitado', 'Todos'] }
  ]);
});

// GET /api/user/profile
app.get('/api/user/profile', authenticateToken, (req, res) => {
  try {
    const user = Array.from(users.values()).find(u => u.id === req.user.id);
    res.json({ id: user.id, email: user.email, name: user.name, plan: user.plan });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/health
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date() });
});

app.listen(PORT, () => {
  console.log(`✅ ContentBoost Server corriendo en http://localhost:${PORT}`);
});
