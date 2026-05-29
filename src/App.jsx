import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'
export default function App() { return (<Routes><Route path="/login" element={<Login />} /><Route element={<Layout />}><Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} /></Route></Routes>) }
