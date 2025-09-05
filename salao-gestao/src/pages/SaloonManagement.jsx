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

const SaloonManagement = () => {
  const [saloons, setSaloons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentSaloon, setCurrentSaloon] = useState(null);
  const [form, setForm] = useState({
    name: '',
    address: '',
    phone: '',
    email: '',
    website: '',
    opening_hours: '',
    description: ''
  });
  const navigate = useNavigate();

  useEffect(() => {
    fetchSaloons();
  }, []);

  const fetchSaloons = async () => {
    try {
      setLoading(true);
      const response = await api.get('/saloons');
      setSaloons(response.data.saloons);
    } catch (err) {
      console.error('Failed to fetch saloons:', err);
      setError('Falha ao carregar salões. Por favor, tente novamente.');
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

  const handleCreateOrUpdateSaloon = async (e) => {
    e.preventDefault();
    try {
      if (currentSaloon) {
        // Update
        await api.put(`/saloons/${currentSaloon.id}`, form);
        toast.success('Salão atualizado com sucesso!');
      } else {
        // Create
        await api.post('/saloons', form);
        toast.success('Salão criado com sucesso!');
      }
      setIsModalOpen(false);
      setForm({
        name: '',
        address: '',
        phone: '',
        email: '',
        website: '',
        opening_hours: '',
        description: ''
      });
      setCurrentSaloon(null);
      fetchSaloons();
    } catch (err) {
      console.error('Failed to save saloon:', err);
      toast.error('Erro ao salvar salão. Verifique os dados e tente novamente.');
    }
  };

  const handleEditClick = (saloon) => {
    setCurrentSaloon(saloon);
    setForm({
      name: saloon.name,
      address: saloon.address,
      phone: saloon.phone,
      email: saloon.email,
      website: saloon.website || '',
      opening_hours: saloon.opening_hours || '',
      description: saloon.description || ''
    });
    setIsModalOpen(true);
  };

  const handleDeleteSaloon = async (saloonId) => {
    if (window.confirm('Tem certeza que deseja excluir este salão?')) {
      try {
        await api.delete(`/saloons/${saloonId}`);
        toast.success('Salão excluído com sucesso!');
        fetchSaloons();
      } catch (err) {
        console.error('Failed to delete saloon:', err);
        toast.error('Erro ao excluir salão. Tente novamente.');
      }
    }
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Carregando salões...</div>;
  }

  if (error) {
    return <div className="min-h-screen flex items-center justify-center text-red-500">{error}</div>;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">Gerenciar Salões</h1>
        
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogTrigger asChild>
            <Button 
              className="mb-6 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white"
              onClick={() => { setCurrentSaloon(null); setForm({ name: '', address: '', phone: '', email: '', website: '', opening_hours: '', description: '' }); setIsModalOpen(true); }}
            >
              Adicionar Novo Salão
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>{currentSaloon ? 'Editar Salão' : 'Adicionar Novo Salão'}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreateOrUpdateSaloon} className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">Nome</Label>
                <Input id="name" name="name" value={form.name} onChange={handleInputChange} className="col-span-3" required />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="address" className="text-right">Endereço</Label>
                <Input id="address" name="address" value={form.address} onChange={handleInputChange} className="col-span-3" required />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="phone" className="text-right">Telefone</Label>
                <Input id="phone" name="phone" value={form.phone} onChange={handleInputChange} className="col-span-3" required />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="email" className="text-right">E-mail</Label>
                <Input id="email" name="email" type="email" value={form.email} onChange={handleInputChange} className="col-span-3" required />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="website" className="text-right">Site</Label>
                <Input id="website" name="website" value={form.website} onChange={handleInputChange} className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="opening_hours" className="text-right">Horário</Label>
                <Input id="opening_hours" name="opening_hours" value={form.opening_hours} onChange={handleInputChange} className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="description" className="text-right">Descrição</Label>
                <Input id="description" name="description" value={form.description} onChange={handleInputChange} className="col-span-3" />
              </div>
              <DialogFooter>
                <Button type="submit">{currentSaloon ? 'Salvar Alterações' : 'Adicionar Salão'}</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        {saloons.length === 0 ? (
          <p className="text-gray-600">Nenhum salão cadastrado. Adicione um novo salão para começar!</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {saloons.map((saloon) => (
              <Card key={saloon.id} className="shadow-lg">
                <CardHeader>
                  <CardTitle>{saloon.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700"><strong>Endereço:</strong> {saloon.address}</p>
                  <p className="text-gray-700"><strong>Telefone:</strong> {saloon.phone}</p>
                  <p className="text-gray-700"><strong>E-mail:</strong> {saloon.email}</p>
                  {saloon.website && <p className="text-gray-700"><strong>Site:</strong> <a href={saloon.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">{saloon.website}</a></p>}
                  {saloon.opening_hours && <p className="text-gray-700"><strong>Horário:</strong> {saloon.opening_hours}</p>}
                  {saloon.description && <p className="text-gray-700"><strong>Descrição:</strong> {saloon.description}</p>}
                  <div className="mt-4 flex space-x-2">
                    <Button variant="outline" onClick={() => handleEditClick(saloon)}>Editar</Button>
                    <Button variant="destructive" onClick={() => handleDeleteSaloon(saloon.id)}>Excluir</Button>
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

export default SaloonManagement;


