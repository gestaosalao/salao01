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

const ServiceManagement = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentService, setCurrentService] = useState(null);
  const [saloons, setSaloons] = useState([]);
  const [selectedSaloonId, setSelectedSaloonId] = useState('');
  const [form, setForm] = useState({
    name: '',
    description: '',
    price: 0,
    duration_minutes: 0
  });
  const navigate = useNavigate();

  useEffect(() => {
    fetchSaloons();
  }, []);

  useEffect(() => {
    if (selectedSaloonId) {
      fetchServices(selectedSaloonId);
    }
  }, [selectedSaloonId]);

  const fetchSaloons = async () => {
    try {
      const response = await api.get('/saloons');
      setSaloons(response.data.saloons);
      if (response.data.saloons.length > 0) {
        setSelectedSaloonId(response.data.saloons[0].id);
      }
    } catch (err) {
      console.error('Failed to fetch saloons:', err);
      setError('Falha ao carregar salões. Por favor, tente novamente.');
      if (err.response && err.response.status === 401) {
        navigate('/login');
      }
    }
  };

  const fetchServices = async (saloonId) => {
    try {
      setLoading(true);
      const response = await api.get(`/saloons/${saloonId}/services`);
      setServices(response.data.services);
    } catch (err) {
      console.error('Failed to fetch services:', err);
      setError('Falha ao carregar serviços. Por favor, tente novamente.');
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

  const handleCreateOrUpdateService = async (e) => {
    e.preventDefault();
    if (!selectedSaloonId) {
      toast.error('Por favor, selecione um salão.');
      return;
    }
    try {
      const dataToSend = { 
        ...form, 
        price: parseFloat(form.price),
        duration_minutes: parseInt(form.duration_minutes)
      };
      if (currentService) {
        // Update
        await api.put(`/saloons/${selectedSaloonId}/services/${currentService.id}`, dataToSend);
        toast.success('Serviço atualizado com sucesso!');
      } else {
        // Create
        await api.post(`/saloons/${selectedSaloonId}/services`, dataToSend);
        toast.success('Serviço criado com sucesso!');
      }
      setIsModalOpen(false);
      setForm({ name: '', description: '', price: 0, duration_minutes: 0 });
      setCurrentService(null);
      fetchServices(selectedSaloonId);
    } catch (err) {
      console.error('Failed to save service:', err);
      toast.error('Erro ao salvar serviço. Verifique os dados e tente novamente.');
    }
  };

  const handleEditClick = (service) => {
    setCurrentService(service);
    setForm({
      name: service.name,
      description: service.description || '',
      price: service.price || 0,
      duration_minutes: service.duration_minutes || 0
    });
    setIsModalOpen(true);
  };

  const handleDeleteService = async (serviceId) => {
    if (!selectedSaloonId) {
      toast.error('Por favor, selecione um salão.');
      return;
    }
    if (window.confirm('Tem certeza que deseja excluir este serviço?')) {
      try {
        await api.delete(`/saloons/${selectedSaloonId}/services/${serviceId}`);
        toast.success('Serviço excluído com sucesso!');
        fetchServices(selectedSaloonId);
      } catch (err) {
        console.error('Failed to delete service:', err);
        toast.error('Erro ao excluir serviço. Tente novamente.');
      }
    }
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Carregando serviços...</div>;
  }

  if (error) {
    return <div className="min-h-screen flex items-center justify-center text-red-500">{error}</div>;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">Gerenciar Serviços</h1>
        
        <div className="mb-6">
          <Label htmlFor="saloon-select" className="mr-2">Selecionar Salão:</Label>
          <select
            id="saloon-select"
            value={selectedSaloonId}
            onChange={(e) => setSelectedSaloonId(e.target.value)}
            className="p-2 border rounded-md"
          >
            {saloons.map(saloon => (
              <option key={saloon.id} value={saloon.id}>{saloon.name}</option>
            ))}
          </select>
        </div>

        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogTrigger asChild>
            <Button 
              className="mb-6 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white"
              onClick={() => { setCurrentService(null); setForm({ name: '', description: '', price: 0, duration_minutes: 0 }); setIsModalOpen(true); }}
            >
              Adicionar Novo Serviço
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>{currentService ? 'Editar Serviço' : 'Adicionar Novo Serviço'}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreateOrUpdateService} className="grid gap-4 py-4">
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
                <Label htmlFor="duration_minutes" className="text-right">Duração (min)</Label>
                <Input id="duration_minutes" name="duration_minutes" type="number" value={form.duration_minutes} onChange={handleInputChange} className="col-span-3" required />
              </div>
              <DialogFooter>
                <Button type="submit">{currentService ? 'Salvar Alterações' : 'Adicionar Serviço'}</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        {services.length === 0 ? (
          <p className="text-gray-600">Nenhum serviço cadastrado para este salão. Adicione um novo serviço para começar!</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <Card key={service.id} className="shadow-lg">
                <CardHeader>
                  <CardTitle>{service.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  {service.description && <p className="text-gray-700"><strong>Descrição:</strong> {service.description}</p>}
                  <p className="text-gray-700"><strong>Preço:</strong> R$ {service.price.toFixed(2)}</p>
                  <p className="text-gray-700"><strong>Duração:</strong> {service.duration_minutes} minutos</p>
                  <div className="mt-4 flex space-x-2">
                    <Button variant="outline" onClick={() => handleEditClick(service)}>Editar</Button>
                    <Button variant="destructive" onClick={() => handleDeleteService(service.id)}>Excluir</Button>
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

export default ServiceManagement;


