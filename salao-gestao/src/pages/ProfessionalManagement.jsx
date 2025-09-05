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

const ProfessionalManagement = () => {
  const [professionals, setProfessionals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentProfessional, setCurrentProfessional] = useState(null);
  const [saloons, setSaloons] = useState([]);
  const [selectedSaloonId, setSelectedSaloonId] = useState('');
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    specialty: '',
    commission_rate: 0,
    notes: ''
  });
  const navigate = useNavigate();

  useEffect(() => {
    fetchSaloons();
  }, []);

  useEffect(() => {
    if (selectedSaloonId) {
      fetchProfessionals(selectedSaloonId);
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

  const fetchProfessionals = async (saloonId) => {
    try {
      setLoading(true);
      const response = await api.get(`/saloons/${saloonId}/professionals`);
      setProfessionals(response.data.professionals);
    } catch (err) {
      console.error('Failed to fetch professionals:', err);
      setError('Falha ao carregar profissionais. Por favor, tente novamente.');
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

  const handleCreateOrUpdateProfessional = async (e) => {
    e.preventDefault();
    if (!selectedSaloonId) {
      toast.error('Por favor, selecione um salão.');
      return;
    }
    try {
      const dataToSend = { ...form, commission_rate: parseFloat(form.commission_rate) };
      if (currentProfessional) {
        // Update
        await api.put(`/saloons/${selectedSaloonId}/professionals/${currentProfessional.id}`, dataToSend);
        toast.success('Profissional atualizado com sucesso!');
      } else {
        // Create
        await api.post(`/saloons/${selectedSaloonId}/professionals`, dataToSend);
        toast.success('Profissional criado com sucesso!');
      }
      setIsModalOpen(false);
      setForm({ name: '', email: '', phone: '', specialty: '', commission_rate: 0, notes: '' });
      setCurrentProfessional(null);
      fetchProfessionals(selectedSaloonId);
    } catch (err) {
      console.error('Failed to save professional:', err);
      toast.error('Erro ao salvar profissional. Verifique os dados e tente novamente.');
    }
  };

  const handleEditClick = (professional) => {
    setCurrentProfessional(professional);
    setForm({
      name: professional.name,
      email: professional.email,
      phone: professional.phone,
      specialty: professional.specialty || '',
      commission_rate: professional.commission_rate || 0,
      notes: professional.notes || ''
    });
    setIsModalOpen(true);
  };

  const handleDeleteProfessional = async (professionalId) => {
    if (!selectedSaloonId) {
      toast.error('Por favor, selecione um salão.');
      return;
    }
    if (window.confirm('Tem certeza que deseja excluir este profissional?')) {
      try {
        await api.delete(`/saloons/${selectedSaloonId}/professionals/${professionalId}`);
        toast.success('Profissional excluído com sucesso!');
        fetchProfessionals(selectedSaloonId);
      } catch (err) {
        console.error('Failed to delete professional:', err);
        toast.error('Erro ao excluir profissional. Tente novamente.');
      }
    }
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Carregando profissionais...</div>;
  }

  if (error) {
    return <div className="min-h-screen flex items-center justify-center text-red-500">{error}</div>;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">Gerenciar Profissionais</h1>
        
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
              onClick={() => { setCurrentProfessional(null); setForm({ name: '', email: '', phone: '', specialty: '', commission_rate: 0, notes: '' }); setIsModalOpen(true); }}
            >
              Adicionar Novo Profissional
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>{currentProfessional ? 'Editar Profissional' : 'Adicionar Novo Profissional'}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreateOrUpdateProfessional} className="grid gap-4 py-4">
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
                <Label htmlFor="specialty" className="text-right">Especialidade</Label>
                <Input id="specialty" name="specialty" value={form.specialty} onChange={handleInputChange} className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="commission_rate" className="text-right">Comissão (%)</Label>
                <Input id="commission_rate" name="commission_rate" type="number" step="0.01" value={form.commission_rate} onChange={handleInputChange} className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="notes" className="text-right">Notas</Label>
                <Input id="notes" name="notes" value={form.notes} onChange={handleInputChange} className="col-span-3" />
              </div>
              <DialogFooter>
                <Button type="submit">{currentProfessional ? 'Salvar Alterações' : 'Adicionar Profissional'}</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        {professionals.length === 0 ? (
          <p className="text-gray-600">Nenhum profissional cadastrado para este salão. Adicione um novo profissional para começar!</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {professionals.map((professional) => (
              <Card key={professional.id} className="shadow-lg">
                <CardHeader>
                  <CardTitle>{professional.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700"><strong>E-mail:</strong> {professional.email}</p>
                  <p className="text-gray-700"><strong>Telefone:</strong> {professional.phone}</p>
                  {professional.specialty && <p className="text-gray-700"><strong>Especialidade:</strong> {professional.specialty}</p>}
                  {professional.commission_rate !== undefined && <p className="text-gray-700"><strong>Comissão:</strong> {professional.commission_rate}%</p>}
                  {professional.notes && <p className="text-gray-700"><strong>Notas:</strong> {professional.notes}</p>}
                  <div className="mt-4 flex space-x-2">
                    <Button variant="outline" onClick={() => handleEditClick(professional)}>Editar</Button>
                    <Button variant="destructive" onClick={() => handleDeleteProfessional(professional.id)}>Excluir</Button>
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

export default ProfessionalManagement;


