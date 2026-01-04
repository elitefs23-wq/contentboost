import { useState, useEffect } from 'react'
import { Zap, LogOut, Menu, X } from 'lucide-react'
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

export default function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(localStorage.getItem('token'))
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (token) fetchUserProfile()
  }, [token])

  const fetchUserProfile = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/user/profile`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      setUser(response.data)
    } catch (error) {
      localStorage.removeItem('token')
      setToken(null)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    setToken(null)
    setUser(null)
    setCurrentPage('home')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Navbar */}
      <nav className="bg-slate-900/80 backdrop-blur border-b border-slate-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => setCurrentPage('home')}>
              <Zap className="w-8 h-8 text-blue-500" />
              <span className="text-2xl font-bold text-white">ContentBoost</span>
            </div>

            <div className="hidden md:flex items-center gap-6">
              {!token ? (
                <>
                  <button onClick={() => setCurrentPage('login')} className="text-gray-300 hover:text-white">Login</button>
                  <button onClick={() => setCurrentPage('register')} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg">Registrarse</button>
                </>
              ) : (
                <>
                  <button onClick={() => setCurrentPage('dashboard')} className="text-gray-300 hover:text-white">Dashboard</button>
                  <button onClick={() => setCurrentPage('pricing')} className="text-gray-300 hover:text-white">Planes</button>
                  <span className="text-gray-300">{user?.email}</span>
                  <button onClick={handleLogout} className="text-gray-300 hover:text-white">Logout</button>
                </>
              )}
            </div>

            <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X className="w-6 h-6 text-white" /> : <Menu className="w-6 h-6 text-white" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Contenido */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {currentPage === 'home' && <HomePage setCurrentPage={setCurrentPage} token={token} />}
        {currentPage === 'login' && <LoginPage setCurrentPage={setCurrentPage} setToken={setToken} />}
        {currentPage === 'register' && <RegisterPage setCurrentPage={setCurrentPage} setToken={setToken} />}
        {currentPage === 'dashboard' && token && <DashboardPage token={token} />}
        {currentPage === 'pricing' && <PricingPage />}
      </main>
    </div>
  )
}

function HomePage({ setCurrentPage, token }) {
  return (
    <div className="space-y-12">
      <section className="text-center space-y-6 py-20">
        <h1 className="text-5xl md:text-6xl font-bold text-white">
          Genera Contenido con <span className="text-blue-500">IA</span>
        </h1>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
          Crea artículos, descripciones, emails y más en segundos.
        </p>
        <div className="flex gap-4 justify-center">
          {!token ? (
            <>
              <button onClick={() => setCurrentPage('register')} className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold">Comenzar Gratis</button>
              <button onClick={() => setCurrentPage('login')} className="border border-blue-600 text-blue-400 px-8 py-3 rounded-lg font-semibold">Iniciar Sesión</button>
            </>
          ) : (
            <button onClick={() => setCurrentPage('dashboard')} className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold">Ir al Dashboard</button>
          )}
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-8 py-12">
        {['Artículos', 'Descripciones', 'Emails', 'Títulos SEO', 'Meta Descripciones', 'Posts Sociales'].map((feature, i) => (
          <div key={i} className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 hover:border-blue-500">
            <h3 className="text-lg font-semibold text-white mb-2">{feature}</h3>
            <p className="text-gray-400">Genera {feature.toLowerCase()} profesionales</p>
          </div>
        ))}
      </section>

      <PricingPage />
    </div>
  )
}

function LoginPage({ setCurrentPage, setToken }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const response = await axios.post(`${API_URL}/api/auth/login`, { email, password })
      localStorage.setItem('token', response.data.token)
      setToken(response.data.token)
      setCurrentPage('dashboard')
    } catch (err) {
      setError(err.response?.data?.error || 'Error al iniciar sesión')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md mx-auto bg-slate-800 rounded-lg p-8 border border-slate-700">
      <h2 className="text-2xl font-bold text-white mb-6">Iniciar Sesión</h2>
      {error && <div className="bg-red-500/20 text-red-400 p-3 rounded mb-4">{error}</div>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-slate-700 text-white px-4 py-2 rounded border border-slate-600" />
        <input type="password" placeholder="Contraseña" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-slate-700 text-white px-4 py-2 rounded border border-slate-600" />
        <button type="submit" disabled={loading} className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded font-semibold">{loading ? 'Cargando...' : 'Iniciar Sesión'}</button>
      </form>
      <p className="text-gray-400 text-center mt-4">¿No tienes cuenta? <button onClick={() => setCurrentPage('register')} className="text-blue-400 hover:underline">Registrarse</button></p>
    </div>
  )
}

function RegisterPage({ setCurrentPage, setToken }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const response = await axios.post(`${API_URL}/api/auth/register`, { email, password, name })
      localStorage.setItem('token', response.data.token)
      setToken(response.data.token)
      setCurrentPage('dashboard')
    } catch (err) {
      setError(err.response?.data?.error || 'Error al registrarse')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md mx-auto bg-slate-800 rounded-lg p-8 border border-slate-700">
      <h2 className="text-2xl font-bold text-white mb-6">Crear Cuenta</h2>
      {error && <div className="bg-red-500/20 text-red-400 p-3 rounded mb-4">{error}</div>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" placeholder="Nombre" value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-slate-700 text-white px-4 py-2 rounded border border-slate-600" />
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-slate-700 text-white px-4 py-2 rounded border border-slate-600" />
        <input type="password" placeholder="Contraseña" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-slate-700 text-white px-4 py-2 rounded border border-slate-600" />
        <button type="submit" disabled={loading} className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded font-semibold">{loading ? 'Cargando...' : 'Registrarse'}</button>
      </form>
      <p className="text-gray-400 text-center mt-4">¿Ya tienes cuenta? <button onClick={() => setCurrentPage('login')} className="text-blue-400 hover:underline">Iniciar Sesión</button></p>
    </div>
  )
}

function DashboardPage({ token }) {
  const [contentType, setContentType] = useState('article')
  const [input, setInput] = useState({})
  const [output, setOutput] = useState('')
  const [loading, setLoading] = useState(false)
  const [history, setHistory] = useState([])

  useEffect(() => {
    fetchHistory()
  }, [])

  const fetchHistory = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/content/history`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      setHistory(response.data)
    } catch (error) {
      console.error('Error:', error)
    }
  }

  const handleGenerate = async () => {
    setLoading(true)
    try {
      const response = await axios.post(`${API_URL}/api/content/generate`, { type: contentType, input }, {
        headers: { Authorization: `Bearer ${token}` }
      })
      setOutput(response.data.output)
      fetchHistory()
    } catch (error) {
      alert('Error: ' + error.response?.data?.error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
        <h2 className="text-2xl font-bold text-white mb-6">Generador</h2>
        <div className="space-y-4">
          <select value={contentType} onChange={(e) => setContentType(e.target.value)} className="w-full bg-slate-700 text-white px-4 py-2 rounded border border-slate-600">
            <option value="article">Artículo</option>
            <option value="product_description">Descripción de Producto</option>
            <option value="seo_title">Título SEO</option>
            <option value="email">Email</option>
          </select>
          <input type="text" placeholder="Tema o producto" onChange={(e) => setInput({ ...input, topic: e.target.value })} className="w-full bg-slate-700 text-white px-4 py-2 rounded border border-slate-600" />
          <button onClick={handleGenerate} disabled={loading} className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded font-semibold">{loading ? 'Generando...' : 'Generar'}</button>
        </div>
        {output && (
          <div className="mt-6 bg-slate-700/50 p-4 rounded border border-slate-600">
            <h3 className="text-white font-semibold mb-2">Resultado:</h3>
            <p className="text-gray-300 text-sm">{output}</p>
            <button onClick={() => navigator.clipboard.writeText(output)} className="mt-4 bg-slate-600 hover:bg-slate-500 text-white px-4 py-2 rounded">Copiar</button>
          </div>
        )}
      </div>

      <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
        <h2 className="text-2xl font-bold text-white mb-6">Historial</h2>
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {history.length === 0 ? (
            <p className="text-gray-400">No hay contenido aún</p>
          ) : (
            history.map((item) => (
              <div key={item.id} className="bg-slate-700/50 p-3 rounded border border-slate-600">
                <p className="text-sm text-gray-400">{new Date(item.createdAt).toLocaleDateString()}</p>
                <p className="text-white font-semibold">{item.type}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

function PricingPage() {
  const plans = [
    { name: 'Básico', price: 29, features: ['100 generaciones/mes', '3 tipos'] },
    { name: 'Profesional', price: 99, features: ['500 generaciones/mes', '6 tipos'], popular: true },
    { name: 'Empresarial', price: 299, features: ['Ilimitado', 'Todos'] }
  ]

  return (
    <div className="grid md:grid-cols-3 gap-8">
      {plans.map((plan) => (
        <div key={plan.name} className={`rounded-lg p-8 border ${plan.popular ? 'bg-blue-600/20 border-blue-500' : 'bg-slate-800/50 border-slate-700'}`}>
          {plan.popular && <div className="text-blue-400 text-sm font-semibold mb-2">POPULAR</div>}
          <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
          <div className="text-4xl font-bold text-white mb-6">${plan.price}<span className="text-lg text-gray-400">/mes</span></div>
          <ul className="space-y-3 mb-8">
            {plan.features.map((feature, i) => (
              <li key={i} className="text-gray-300 flex items-center gap-2"><span className="text-blue-400">✓</span> {feature}</li>
            ))}
          </ul>
          <button className={`w-full py-2 rounded font-semibold ${plan.popular ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'border border-blue-600 text-blue-400'}`}>Elegir Plan</button>
        </div>
      ))}
    </div>
  )
}
