import React, { useEffect, useState } from 'react'
import api from '../services/api'
export default function Dashboard() {
  const [stats, setStats] = useState(null)
  useEffect(() => { api.get('/core/stats/').then(res => setStats(res.data)).catch(() => {}) }, [])
  return (<div><h2 className="text-2xl font-semibold mb-4">Panel de control (UHO)</h2><div className="grid grid-cols-1 md:grid-cols-3 gap-4"><div className="bg-white p-4 rounded shadow"><div className="text-sm text-gray-500">Usuarios</div><div className="text-3xl">{stats?.users ?? '0'}</div></div><div className="bg-white p-4 rounded shadow"><div className="text-sm text-gray-500">Estudiantes</div><div className="text-3xl">{stats?.students ?? '0'}</div></div><div className="bg-white p-4 rounded shadow"><div className="text-sm text-gray-500">Proyectos</div><div className="text-3xl">{stats?.projects ?? '0'}</div></div></div></div>)
}
