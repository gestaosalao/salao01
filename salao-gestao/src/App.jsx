import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Recursos from './pages/Recursos'
import Planos from './pages/Planos'
import Suporte from './pages/Suporte'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import SaloonManagement from './pages/SaloonManagement'
import ClientManagement from './pages/ClientManagement'
import ProfessionalManagement from './pages/ProfessionalManagement'
import ServiceManagement from './pages/ServiceManagement'
import FinancialManagement from './pages/FinancialManagement'
import PlanManagement from './pages/PlanManagement'
import SubscriptionManagement from './pages/SubscriptionManagement'
import AppointmentManagement from './pages/AppointmentManagement'
import { Toaster } from 'react-hot-toast'
import './App.css'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background">
        <Toaster />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/recursos" element={<Recursos />} />
          <Route path="/planos" element={<Planos />} />
          <Route path="/suporte" element={<Suporte />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/dashboard/saloons" element={<SaloonManagement />} />
          <Route path="/dashboard/clients" element={<ClientManagement />} />
          <Route path="/dashboard/professionals" element={<ProfessionalManagement />} />
          <Route path="/dashboard/services" element={<ServiceManagement />} />
          <Route path="/dashboard/financial" element={<FinancialManagement />} />
          <Route path="/dashboard/plans" element={<PlanManagement />} />
          <Route path="/dashboard/subscriptions" element={<SubscriptionManagement />} />
          <Route path="/dashboard/appointments" element={<AppointmentManagement />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App

