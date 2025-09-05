import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const token = localStorage.getItem('access_token');
        if (!token) {
          navigate('/login');
          return;
        }

        const response = await api.get('/auth/me');
        setUser(response.data.user);
      } catch (err) {
        console.error('Failed to fetch user data:', err);
        setError('Falha ao carregar dados do usuário. Por favor, faça login novamente.');
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        navigate('/login');
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [navigate]);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Carregando Dashboard...</div>;
  }

  if (error) {
    return <div className="min-h-screen flex items-center justify-center text-red-500">{error}</div>;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">Bem-vindo, {user?.name || 'Usuário'}!</h1>
        <p className="text-lg text-gray-700 mb-8">Este é o seu painel de controle do Salão. Aqui você pode gerenciar seus agendamentos, clientes, profissionais e muito mais.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card de Agendamentos */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Agendamentos</h2>
            <p className="text-gray-600">Visualize e gerencie todos os seus agendamentos.</p>
            <button 
              className="mt-4 px-4 py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600"
              onClick={() => navigate("/dashboard/appointments")}
            >
              Ver Agendamentos
            </button>
          </div>

          {/* Card de Salões */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Salões</h2>
            <p className="text-gray-600">Gerencie seus salões e suas informações.</p>
            <button 
              className="mt-4 px-4 py-2 bg-purple-500 text-white rounded-md hover:bg-purple-600"
              onClick={() => navigate("/dashboard/saloons")}
            >
              Gerenciar Salões
            </button>
          </div>

          {/* Card de Clientes */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Clientes</h2>
            <p className="text-gray-600">Gerencie sua base de clientes e histórico.</p>
            <button 
              className="mt-4 px-4 py-2 bg-purple-500 text-white rounded-md hover:bg-purple-600"
              onClick={() => navigate("/dashboard/clients")}
            >
              Ver Clientes
            </button>
          </div>

          {/* Card de Profissionais */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Profissionais</h2>
            <p className="text-gray-600">Gerencie sua equipe de profissionais.</p>
            <button 
              className="mt-4 px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600"
              onClick={() => navigate("/dashboard/professionals")}
            >
              Ver Profissionais
            </button>
          </div>

          {/* Card de Serviços */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Serviços</h2>
            <p className="text-gray-600">Configure e gerencie os serviços oferecidos.</p>
            <button 
              className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
              onClick={() => navigate("/dashboard/services")}
            >
              Ver Serviços
            </button>
          </div>

          {/* Card Financeiro */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Financeiro</h2>
            <p className="text-gray-600">Acompanhe suas transações e relatórios financeiros.</p>
            <button 
              className="mt-4 px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
              onClick={() => navigate("/dashboard/financial")}
            >
              Ver Financeiro
            </button>
          </div>
          {/* Card de Planos e Assinaturas */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Planos e Assinaturas</h2>
            <p className="text-gray-600">Gerencie seu plano e assinaturas.</p>
            <button 
              className="mt-4 px-4 py-2 bg-yellow-500 text-white rounded-md hover:bg-yellow-600"
              onClick={() => navigate("/dashboard/subscriptions")}
            >
              Ver Assinaturas
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Dashboard;