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

const FinancialManagement = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentTransaction, setCurrentTransaction] = useState(null);
  const [saloons, setSaloons] = useState([]);
  const [selectedSaloonId, setSelectedSaloonId] = useState('');
  const [form, setForm] = useState({
    amount: 0,
    transaction_type: 'income',
    category: '',
    description: '',
    transaction_date: new Date().toISOString().split('T')[0],
    payment_method: ''
  });
  const navigate = useNavigate();

  useEffect(() => {
    fetchSaloons();
  }, []);

  useEffect(() => {
    if (selectedSaloonId) {
      fetchTransactions(selectedSaloonId);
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

  const fetchTransactions = async (saloonId) => {
    try {
      setLoading(true);
      const response = await api.get(`/saloons/${saloonId}/financial-transactions`);
      setTransactions(response.data.financial_transactions);
    } catch (err) {
      console.error('Failed to fetch transactions:', err);
      setError('Falha ao carregar transações financeiras. Por favor, tente novamente.');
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

  const handleCreateOrUpdateTransaction = async (e) => {
    e.preventDefault();
    if (!selectedSaloonId) {
      toast.error('Por favor, selecione um salão.');
      return;
    }
    try {
      const dataToSend = { ...form, amount: parseFloat(form.amount) };
      if (currentTransaction) {
        // Update
        await api.put(`/saloons/${selectedSaloonId}/financial-transactions/${currentTransaction.id}`, dataToSend);
        toast.success('Transação atualizada com sucesso!');
      } else {
        // Create
        await api.post(`/saloons/${selectedSaloonId}/financial-transactions`, dataToSend);
        toast.success('Transação criada com sucesso!');
      }
      setIsModalOpen(false);
      setForm({
        amount: 0,
        transaction_type: 'income',
        category: '',
        description: '',
        transaction_date: new Date().toISOString().split('T')[0],
        payment_method: ''
      });
      setCurrentTransaction(null);
      fetchTransactions(selectedSaloonId);
    } catch (err) {
      console.error('Failed to save transaction:', err);
      toast.error('Erro ao salvar transação. Verifique os dados e tente novamente.');
    }
  };

  const handleEditClick = (transaction) => {
    setCurrentTransaction(transaction);
    setForm({
      amount: transaction.amount,
      transaction_type: transaction.transaction_type,
      category: transaction.category || '',
      description: transaction.description || '',
      transaction_date: transaction.transaction_date.split('T')[0],
      payment_method: transaction.payment_method || ''
    });
    setIsModalOpen(true);
  };

  const handleDeleteTransaction = async (transactionId) => {
    if (!selectedSaloonId) {
      toast.error('Por favor, selecione um salão.');
      return;
    }
    if (window.confirm('Tem certeza que deseja excluir esta transação?')) {
      try {
        await api.delete(`/saloons/${selectedSaloonId}/financial-transactions/${transactionId}`);
        toast.success('Transação excluída com sucesso!');
        fetchTransactions(selectedSaloonId);
      } catch (err) {
        console.error('Failed to delete transaction:', err);
        toast.error('Erro ao excluir transação. Tente novamente.');
      }
    }
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Carregando transações...</div>;
  }

  if (error) {
    return <div className="min-h-screen flex items-center justify-center text-red-500">{error}</div>;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">Gerenciar Transações Financeiras</h1>
        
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
              onClick={() => { setCurrentTransaction(null); setForm({ amount: 0, transaction_type: 'income', category: '', description: '', transaction_date: new Date().toISOString().split('T')[0], payment_method: '' }); setIsModalOpen(true); }}
            >
              Adicionar Nova Transação
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>{currentTransaction ? 'Editar Transação' : 'Adicionar Nova Transação'}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreateOrUpdateTransaction} className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="amount" className="text-right">Valor</Label>
                <Input id="amount" name="amount" type="number" step="0.01" value={form.amount} onChange={handleInputChange} className="col-span-3" required />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="transaction_type" className="text-right">Tipo</Label>
                <select id="transaction_type" name="transaction_type" value={form.transaction_type} onChange={handleInputChange} className="col-span-3 p-2 border rounded-md" required>
                  <option value="income">Receita</option>
                  <option value="expense">Despesa</option>
                </select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="category" className="text-right">Categoria</Label>
                <Input id="category" name="category" value={form.category} onChange={handleInputChange} className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="description" className="text-right">Descrição</Label>
                <Input id="description" name="description" value={form.description} onChange={handleInputChange} className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="transaction_date" className="text-right">Data</Label>
                <Input id="transaction_date" name="transaction_date" type="date" value={form.transaction_date} onChange={handleInputChange} className="col-span-3" required />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="payment_method" className="text-right">Método de Pagamento</Label>
                <Input id="payment_method" name="payment_method" value={form.payment_method} onChange={handleInputChange} className="col-span-3" />
              </div>
              <DialogFooter>
                <Button type="submit">{currentTransaction ? 'Salvar Alterações' : 'Adicionar Transação'}</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        {transactions.length === 0 ? (
          <p className="text-gray-600">Nenhuma transação financeira cadastrada para este salão. Adicione uma nova transação para começar!</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {transactions.map((transaction) => (
              <Card key={transaction.id} className="shadow-lg">
                <CardHeader>
                  <CardTitle>R$ {transaction.amount.toFixed(2)} ({transaction.transaction_type === 'income' ? 'Receita' : 'Despesa'})</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700"><strong>Data:</strong> {new Date(transaction.transaction_date).toLocaleDateString()}</p>
                  {transaction.category && <p className="text-gray-700"><strong>Categoria:</strong> {transaction.category}</p>}
                  {transaction.description && <p className="text-gray-700"><strong>Descrição:</strong> {transaction.description}</p>}
                  {transaction.payment_method && <p className="text-gray-700"><strong>Método:</strong> {transaction.payment_method}</p>}
                  <div className="mt-4 flex space-x-2">
                    <Button variant="outline" onClick={() => handleEditClick(transaction)}>Editar</Button>
                    <Button variant="destructive" onClick={() => handleDeleteTransaction(transaction.id)}>Excluir</Button>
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

export default FinancialManagement;


