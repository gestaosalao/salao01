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

const ClientManagement = () => {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentClient, setCurrentClient] = useState(null);
  const [saloons, setSaloons] = useState([]);
  const [selectedSaloonId, setSelectedSaloonId] = useState('');
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    notes: ''
  });
  const navigate = useNavigate();

  useEffect(() => {
    fetchSaloons();
  }, []);

  useEffect(() => {
    if (selectedSaloonId) {
      fetchClients(selectedSaloonId);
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

  const fetchClients = async (saloonId) => {
    try {
      setLoading(true);
      const response = await api.get(`/saloons/${saloonId}/clients`);
      setClients(response.data.clients);
    } catch (err) {
      console.error('Failed to fetch clients:', err);
      setError('Falha ao carregar clientes. Por favor, tente novamente.');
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

  const handleCreateOrUpdateClient = async (e) => {
    e.preventDefault();
    if (!selectedSaloonId) {
      toast.error('Por favor, selecione um salão.');
      return;
    }
    try {
      if (currentClient) {
        // Update
        await api.put(`/saloons/${selectedSaloonId}/clients/${currentClient.id}`, form);
        toast.success('Cliente atualizado com sucesso!');
      } else {
        // Create
        await api.post(`/saloons/${selectedSaloonId}/clients`, form);
        toast.success('Cliente criado com sucesso!');
      }
      setIsModalOpen(false);
      setForm({ name: '', email: '', phone: '', address: '', notes: '' });
      setCurrentClient(null);
      fetchClients(selectedSaloonId);
    } catch (err) {
      console.error('Failed to save client:', err);
      toast.error('Erro ao salvar cliente. Verifique os dados e tente novamente.');
    }
  };

  const handleEditClick = (client) => {
    setCurrentClient(client);
    setForm({
      name: client.name,
      email: client.email,
      phone: client.phone,
      address: client.address || '',
      notes: client.notes || ''
    });
    setIsModalOpen(true);
  };

  const handleDeleteClient = async (clientId) => {
    if (!selectedSaloonId) {
      toast.error('Por favor, selecione um salão.');
      return;
    }
    if (window.confirm('Tem certeza que deseja excluir este cliente?')) {
      try {
        await api.delete(`/saloons/${selectedSaloonId}/clients/${clientId}`);
        toast.success('Cliente excluído com sucesso!');
        fetchClients(selectedSaloonId);
      } catch (err) {
        console.error('Failed to delete client:', err);
        toast.error('Erro ao excluir cliente. Tente novamente.');
      }
    }
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Carregando clientes...</div>;
  }

  if (error) {
    return <div className="min-h-screen flex items-center justify-center text-red-500">{error}</div>;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">Gerenciar Clientes</h1>
        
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
              onClick={() => { setCurrentClient(null); setForm({ name: '', email: '', phone: '', address: '', notes: '' }); setIsModalOpen(true); }}
            >
              Adicionar Novo Cliente
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>{currentClient ? 'Editar Cliente' : 'Adicionar Novo Cliente'}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreateOrUpdateClient} className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">Nome</Label>
                <Input id="name" name="name" value={form.name} onChange={handleInputChange} className="col-span-3" required />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="email" className="text-right">E-mail</Label>
                <Input id="email" name="email" type="email" value={form.email} onChange={handleInputChange} className="col-span-3" required />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="phone" className="text-right">Telefone</Label>
                <Input id="phone" name="phone" value={form.phone} onChange={handleInputChange} className="col-span-3" required />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="address" className="text-right">Endereço</Label>
                <Input id="address" name="address" value={form.address} onChange={handleInputChange} className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="notes" className="text-right">Notas</Label>
                <Input id="notes" name="notes" value={form.notes} onChange={handleInputChange} className="col-span-3" />
              </div>
              <DialogFooter>
                <Button type="submit">{currentClient ? 'Salvar Alterações' : 'Adicionar Cliente'}</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        {clients.length === 0 ? (
          <p className="text-gray-600">Nenhum cliente cadastrado para este salão. Adicione um novo cliente para começar!</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {clients.map((client) => (
              <Card key={client.id} className="shadow-lg">
                <CardHeader>
                  <CardTitle>{client.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700"><strong>E-mail:</strong> {client.email}</p>
                  <p className="text-gray-700"><strong>Telefone:</strong> {client.phone}</p>
                  {client.address && <p className="text-gray-700"><strong>Endereço:</strong> {client.address}</p>}
                  {client.notes && <p className="text-gray-700"><strong>Notas:</strong> {client.notes}</p>}
                  <div className="mt-4 flex space-x-2">
                    <Button variant="outline" onClick={() => handleEditClick(client)}>Editar</Button>
                    <Button variant="destructive" onClick={() => handleDeleteClient(client.id)}>Excluir</Button>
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

export default ClientManagement;


