import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { toast } from 'react-hot-toast';

const SubscriptionManagement = () => {
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentSubscription, setCurrentSubscription] = useState(null);
  const [users, setUsers] = useState([]);
  const [plans, setPlans] = useState([]);
  const [selectedUserId, setSelectedUserId] = useState('');
  const [selectedPlanId, setSelectedPlanId] = useState('');
  const [form, setForm] = useState({
    start_date: new Date().toISOString().split('T')[0],
    end_date: '',
    status: 'active'
  });
  const navigate = useNavigate();

  useEffect(() => {
    fetchUsersAndPlans();
  }, []);

  useEffect(() => {
    if (selectedUserId) {
      fetchSubscriptions(selectedUserId);
    }
  }, [selectedUserId]);

  const fetchUsersAndPlans = async () => {
    try {
      const usersResponse = await api.get('/users'); // Assuming an endpoint for users
      setUsers(usersResponse.data.users);
      if (usersResponse.data.users.length > 0) {
        setSelectedUserId(usersResponse.data.users[0].id);
      }

      const plansResponse = await api.get('/plans');
      setPlans(plansResponse.data.plans);
      if (plansResponse.data.plans.length > 0) {
        setSelectedPlanId(plansResponse.data.plans[0].id);
      }

    } catch (err) {
      console.error('Failed to fetch users or plans:', err);
      setError('Falha ao carregar usuários ou planos. Por favor, tente novamente.');
      if (err.response && err.response.status === 401) {
        navigate('/login');
      }
    }
  };

  const fetchSubscriptions = async (userId) => {
    try {
      setLoading(true);
      const response = await api.get(`/users/${userId}/subscriptions`);
      setSubscriptions(response.data.subscriptions);
    } catch (err) {
      console.error('Failed to fetch subscriptions:', err);
      setError('Falha ao carregar assinaturas. Por favor, tente novamente.');
      if (err.response && err.response.status === 401) {
        navigate('/login');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleCreateOrUpdateSubscription = async (e) => {
    e.preventDefault();
    if (!selectedUserId || !selectedPlanId) {
      toast.error('Por favor, selecione um usuário e um plano.');
      return;
    }
    try {
      const dataToSend = {
        ...form,
        user_id: selectedUserId,
        plan_id: selectedPlanId
      };
      if (currentSubscription) {
        // Update
        await api.put(`/users/${selectedUserId}/subscriptions/${currentSubscription.id}`, dataToSend);
        toast.success('Assinatura atualizada com sucesso!');
      } else {
        // Create
        await api.post(`/users/${selectedUserId}/subscriptions`, dataToSend);
        toast.success('Assinatura criada com sucesso!');
      }
      setIsModalOpen(false);
      setForm({
        start_date: new Date().toISOString().split('T')[0],
        end_date: '',
        status: 'active'
      });
      setCurrentSubscription(null);
      fetchSubscriptions(selectedUserId);
    } catch (err) {
      console.error('Failed to save subscription:', err);
      toast.error('Erro ao salvar assinatura. Verifique os dados e tente novamente.');
    }
  };

  const handleEditClick = (subscription) => {
    setCurrentSubscription(subscription);
    setForm({
      start_date: subscription.start_date.split('T')[0],
      end_date: subscription.end_date ? subscription.end_date.split('T')[0] : '',
      status: subscription.status
    });
    setSelectedUserId(subscription.user_id);
    setSelectedPlanId(subscription.plan_id);
    setIsModalOpen(true);
  };

  const handleDeleteSubscription = async (subscriptionId) => {
    if (!selectedUserId) {
      toast.error('Por favor, selecione um usuário.');
      return;
    }
    if (window.confirm('Tem certeza que deseja excluir esta assinatura?')) {
      try {
        await api.delete(`/users/${selectedUserId}/subscriptions/${subscriptionId}`);
        toast.success('Assinatura excluída com sucesso!');
        fetchSubscriptions(selectedUserId);
      } catch (err) {
        console.error('Failed to delete subscription:', err);
        toast.error('Erro ao excluir assinatura. Tente novamente.');
      }
    }
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Carregando assinaturas...</div>;
  }

  if (error) {
    return <div className="min-h-screen flex items-center justify-center text-red-500">{error}</div>;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">Gerenciar Assinaturas</h1>
        
        <div className="mb-6 flex space-x-4">
          <div>
            <Label htmlFor="user-select" className="mr-2">Selecionar Usuário:</Label>
            <select
              id="user-select"
              value={selectedUserId}
              onChange={(e) => setSelectedUserId(e.target.value)}
              className="p-2 border rounded-md"
            >
              {users.map(user => (
                <option key={user.id} value={user.id}>{user.name} ({user.email})</option>
              ))}
            </select>
          </div>
          <div>
            <Label htmlFor="plan-select" className="mr-2">Selecionar Plano:</Label>
            <select
              id="plan-select"
              value={selectedPlanId}
              onChange={(e) => setSelectedPlanId(e.target.value)}
              className="p-2 border rounded-md"
            >
              {plans.map(plan => (
                <option key={plan.id} value={plan.id}>{plan.name} (R$ {plan.price.toFixed(2)})</option>
              ))}
            </select>
          </div>
        </div>

        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogTrigger asChild>
            <Button 
              className="mb-6 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white"
              onClick={() => { setCurrentSubscription(null); setForm({ start_date: new Date().toISOString().split('T')[0], end_date: '', status: 'active' }); setIsModalOpen(true); }}
            >
              Adicionar Nova Assinatura
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>{currentSubscription ? 'Editar Assinatura' : 'Adicionar Nova Assinatura'}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreateOrUpdateSubscription} className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="start_date" className="text-right">Data Início</Label>
                <Input id="start_date" name="start_date" type="date" value={form.start_date} onChange={handleInputChange} className="col-span-3" required />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="end_date" className="text-right">Data Fim</Label>
                <Input id="end_date" name="end_date" type="date" value={form.end_date} onChange={handleInputChange} className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="status" className="text-right">Status</Label>
                <select id="status" name="status" value={form.status} onChange={handleInputChange} className="col-span-3 p-2 border rounded-md" required>
                  <option value="active">Ativa</option>
                  <option value="inactive">Inativa</option>
                  <option value="cancelled">Cancelada</option>
                  <option value="expired">Expirada</option>
                </select>
              </div>
              <DialogFooter>
                <Button type="submit">{currentSubscription ? 'Salvar Alterações' : 'Adicionar Assinatura'}</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        {subscriptions.length === 0 ? (
          <p className="text-gray-600">Nenhuma assinatura cadastrada para este usuário. Adicione uma nova assinatura para começar!</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {subscriptions.map((subscription) => (
              <Card key={subscription.id} className="shadow-lg">
                <CardHeader>
                  <CardTitle>Assinatura para {users.find(u => u.id === subscription.user_id)?.name || 'Usuário Desconhecido'}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700"><strong>Plano:</strong> {plans.find(p => p.id === subscription.plan_id)?.name || 'Plano Desconhecido'}</p>
                  <p className="text-gray-700"><strong>Início:</strong> {new Date(subscription.start_date).toLocaleDateString()}</p>
                  {subscription.end_date && <p className="text-gray-700"><strong>Fim:</strong> {new Date(subscription.end_date).toLocaleDateString()}</p>}
                  <p className="text-gray-700"><strong>Status:</strong> {subscription.status}</p>
                  <div className="mt-4 flex space-x-2">
                    <Button variant="outline" onClick={() => handleEditClick(subscription)}>Editar</Button>
                    <Button variant="destructive" onClick={() => handleDeleteSubscription(subscription.id)}>Excluir</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default SubscriptionManagement;


