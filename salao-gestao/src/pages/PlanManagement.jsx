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

const PlanManagement = () => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentPlan, setCurrentPlan] = useState(null);
  const [form, setForm] = useState({
    name: '',
    description: '',
    price: 0,
    duration_months: 0,
    features: ''
  });
  const navigate = useNavigate();

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    try {
      setLoading(true);
      const response = await api.get('/plans');
      setPlans(response.data.plans);
    } catch (err) {
      console.error('Failed to fetch plans:', err);
      setError('Falha ao carregar planos. Por favor, tente novamente.');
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

  const handleCreateOrUpdatePlan = async (e) => {
    e.preventDefault();
    try {
      const dataToSend = {
        ...form,
        price: parseFloat(form.price),
        duration_months: parseInt(form.duration_months)
      };
      if (currentPlan) {
        // Update
        await api.put(`/plans/${currentPlan.id}`, dataToSend);
        toast.success('Plano atualizado com sucesso!');
      } else {
        // Create
        await api.post('/plans', dataToSend);
        toast.success('Plano criado com sucesso!');
      }
      setIsModalOpen(false);
      setForm({ name: '', description: '', price: 0, duration_months: 0, features: '' });
      setCurrentPlan(null);
      fetchPlans();
    } catch (err) {
      console.error('Failed to save plan:', err);
      toast.error('Erro ao salvar plano. Verifique os dados e tente novamente.');
    }
  };

  const handleEditClick = (plan) => {
    setCurrentPlan(plan);
    setForm({
      name: plan.name,
      description: plan.description || '',
      price: plan.price || 0,
      duration_months: plan.duration_months || 0,
      features: plan.features || ''
    });
    setIsModalOpen(true);
  };

  const handleDeletePlan = async (planId) => {
    if (window.confirm('Tem certeza que deseja excluir este plano?')) {
      try {
        await api.delete(`/plans/${planId}`);
        toast.success('Plano excluído com sucesso!');
        fetchPlans();
      } catch (err) {
        console.error('Failed to delete plan:', err);
        toast.error('Erro ao excluir plano. Tente novamente.');
      }
    }
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Carregando planos...</div>;
  }

  if (error) {
    return <div className="min-h-screen flex items-center justify-center text-red-500">{error}</div>;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">Gerenciar Planos</h1>
        
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogTrigger asChild>
            <Button 
              className="mb-6 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white"
              onClick={() => { setCurrentPlan(null); setForm({ name: '', description: '', price: 0, duration_months: 0, features: '' }); setIsModalOpen(true); }}
            >
              Adicionar Novo Plano
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>{currentPlan ? 'Editar Plano' : 'Adicionar Novo Plano'}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreateOrUpdatePlan} className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">Nome</Label>
                <Input id="name" name="name" value={form.name} onChange={handleInputChange} className="col-span-3" required />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="description" className="text-right">Descrição</Label>
                <Input id="description" name="description" value={form.description} onChange={handleInputChange} className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="price" className="text-right">Preço</Label>
                <Input id="price" name="price" type="number" step="0.01" value={form.price} onChange={handleInputChange} className="col-span-3" required />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="duration_months" className="text-right">Duração (meses)</Label>
                <Input id="duration_months" name="duration_months" type="number" value={form.duration_months} onChange={handleInputChange} className="col-span-3" required />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="features" className="text-right">Recursos</Label>
                <Input id="features" name="features" value={form.features} onChange={handleInputChange} className="col-span-3" />
              </div>
              <DialogFooter>
                <Button type="submit">{currentPlan ? 'Salvar Alterações' : 'Adicionar Plano'}</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        {plans.length === 0 ? (
          <p className="text-gray-600">Nenhum plano cadastrado. Adicione um novo plano para começar!</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {plans.map((plan) => (
              <Card key={plan.id} className="shadow-lg">
                <CardHeader>
                  <CardTitle>{plan.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  {plan.description && <p className="text-gray-700"><strong>Descrição:</strong> {plan.description}</p>}
                  <p className="text-gray-700"><strong>Preço:</strong> R$ {plan.price.toFixed(2)}</p>
                  <p className="text-gray-700"><strong>Duração:</strong> {plan.duration_months} meses</p>
                  {plan.features && <p className="text-gray-700"><strong>Recursos:</strong> {plan.features}</p>}
                  <div className="mt-4 flex space-x-2">
                    <Button variant="outline" onClick={() => handleEditClick(plan)}>Editar</Button>
                    <Button variant="destructive" onClick={() => handleDeletePlan(plan.id)}>Excluir</Button>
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

export default PlanManagement;


