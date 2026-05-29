import React, { useState } from 'react'
import { login } from '../services/auth'
import { useNavigate } from 'react-router-dom'
export default function Login() {
  const [username, setUsername] = useState(''); const [password, setPassword] = useState(''); const navigate = useNavigate();
  async function handleSubmit(e) { e.preventDefault(); try { await login(username, password); navigate('/'); } catch (err) { alert('Error de autenticación'); } }
  return (<div className="max-w-md mx-auto mt-20 bg-white p-6 rounded shadow"><h1 className="text-2xl mb-4">Iniciar sesión</h1><form onSubmit={handleSubmit}><input className="w-full p-2 border mb-3" placeholder="Usuario" value={username} onChange={e => setUsername(e.target.value)} /><input className="w-full p-2 border mb-3" placeholder="Contraseña" type="password" value={password} onChange={e => setPassword(e.target.value)} /><button className="w-full bg-blue-600 text-white p-2 rounded">Entrar</button></form></div>)
}
