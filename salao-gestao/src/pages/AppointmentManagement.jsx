import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import { toast } from 'react-hot-toast';

const AppointmentManagement = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentAppointment, setCurrentAppointment] = useState(null);
  const [saloons, setSaloons] = useState([]);
  const [clients, setClients] = useState([]);
  const [professionals, setProfessionals] = useState([]);
  const [services, setServices] = useState([]);
  const [selectedSaloonId, setSelectedSaloonId] = useState('');
  const [form, setForm] = useState({
    client_id: '',
    professional_id: '',
    service_id: '',
    appointment_date: new Date().toISOString().split('T')[0],
    appointment_time: '09:00',
    status: 'scheduled',
    notes: ''
  });
  const navigate = useNavigate();

  useEffect(() => {
    fetchSaloons();
  }, []);

  useEffect(() => {
    if (selectedSaloonId) {
      fetchClients(selectedSaloonId);
      fetchProfessionals(selectedSaloonId);
      fetchServices(selectedSaloonId);
      fetchAppointments(selectedSaloonId);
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
      const response = await api.get(`/saloons/${saloonId}/clients`);
      setClients(response.data.clients);
    } catch (err) {
      console.error('Failed to fetch clients:', err);
    }
  };

  const fetchProfessionals = async (saloonId) => {
    try {
      const response = await api.get(`/saloons/${saloonId}/professionals`);
      setProfessionals(response.data.professionals);
    } catch (err) {
      console.error('Failed to fetch professionals:', err);
    }
  };

  const fetchServices = async (saloonId) => {
    try {
      const response = await api.get(`/saloons/${saloonId}/services`);
      setServices(response.data.services);
    } catch (err) {
      console.error('Failed to fetch services:', err);
    }
  };

  const fetchAppointments = async (saloonId) => {
    try {
      setLoading(true);
      const response = await api.get(`/saloons/${saloonId}/appointments`);
      setAppointments(response.data.appointments);
    } catch (err) {
      console.error('Failed to fetch appointments:', err);
      setError('Falha ao carregar agendamentos. Por favor, tente novamente.');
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

  const handleCreateOrUpdateAppointment = async (e) => {
    e.preventDefault();
    if (!selectedSaloonId) {
      toast.error('Por favor, selecione um salão.');
      return;
    }
    try {
      const dataToSend = { ...form };
      if (currentAppointment) {
        // Update
        await api.put(`/saloons/${selectedSaloonId}/appointments/${currentAppointment.id}`, dataToSend);
        toast.success('Agendamento atualizado com sucesso!');
      } else {
        // Create
        await api.post(`/saloons/${selectedSaloonId}/appointments`, dataToSend);
        toast.success('Agendamento criado com sucesso!');
      }
      setIsModalOpen(false);
      setForm({
        client_id: '',
        professional_id: '',
        service_id: '',
        appointment_date: new Date().toISOString().split('T')[0],
        appointment_time: '09:00',
        status: 'scheduled',
        notes: ''
      });
      setCurrentAppointment(null);
      fetchAppointments(selectedSaloonId);
    } catch (err) {
      console.error('Failed to save appointment:', err);
      toast.error('Erro ao salvar agendamento. Verifique os dados e tente novamente.');
    }
  };

  const handleEditClick = (appointment) => {
    setCurrentAppointment(appointment);
    setForm({
      client_id: appointment.client_id,
      professional_id: appointment.professional_id,
      service_id: appointment.service_id,
      appointment_date: appointment.appointment_date.split('T')[0],
      appointment_time: appointment.appointment_time,
      status: appointment.status,
      notes: appointment.notes || ''
    });
    setIsModalOpen(true);
  };

  const handleDeleteAppointment = async (appointmentId) => {
    if (!selectedSaloonId) {
      toast.error('Por favor, selecione um salão.');
      return;
    }
    if (window.confirm('Tem certeza que deseja excluir este agendamento?')) {
      try {
        await api.delete(`/saloons/${selectedSaloonId}/appointments/${appointmentId}`);
        toast.success('Agendamento excluído com sucesso!');
        fetchAppointments(selectedSaloonId);
      } catch (err) {
        console.error('Failed to delete appointment:', err);
        toast.error('Erro ao excluir agendamento. Tente novamente.');
      }
    }
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Carregando agendamentos...</div>;
  }

  if (error) {
    return <div className="min-h-screen flex items-center justify-center text-red-500">{error}</div>;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">Gerenciar Agendamentos</h1>
        
        <div className="mb-6">
          <label htmlFor="saloon-select" className="mr-2">Selecionar Salão:</label>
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

        {isModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg max-w-md w-full mx-4">
              <h2 className="text-xl font-bold mb-4">
                {currentAppointment ? 'Editar Agendamento' : 'Adicionar Novo Agendamento'}
              </h2>
              <form onSubmit={handleCreateOrUpdateAppointment} className="space-y-4">
                <div>
                  <label htmlFor="client_id" className="block text-sm font-medium text-gray-700">Cliente</label>
                  <select
                    id="client_id"
                    name="client_id"
                    value={form.client_id}
                    onChange={handleInputChange}
                    className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                    required
                  >
                    <option value="">Selecione um cliente</option>
                    {clients.map(client => (
                      <option key={client.id} value={client.id}>{client.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="professional_id" className="block text-sm font-medium text-gray-700">Profissional</label>
                  <select
                    id="professional_id"
                    name="professional_id"
                    value={form.professional_id}
                    onChange={handleInputChange}
                    className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                    required
                  >
                    <option value="">Selecione um profissional</option>
                    {professionals.map(professional => (
                      <option key={professional.id} value={professional.id}>{professional.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="service_id" className="block text-sm font-medium text-gray-700">Serviço</label>
                  <select
                    id="service_id"
                    name="service_id"
                    value={form.service_id}
                    onChange={handleInputChange}
                    className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                    required
                  >
                    <option value="">Selecione um serviço</option>
                    {services.map(service => (
                      <option key={service.id} value={service.id}>
                        {service.name} (R$ {service.price ? service.price.toFixed(2) : '0.00'})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="appointment_date" className="block text-sm font-medium text-gray-700">Data</label>
                  <input
                    id="appointment_date"
                    name="appointment_date"
                    type="date"
                    value={form.appointment_date}
                    onChange={handleInputChange}
                    className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="appointment_time" className="block text-sm font-medium text-gray-700">Hora</label>
                  <input
                    id="appointment_time"
                    name="appointment_time"
                    type="time"
                    value={form.appointment_time}
                    onChange={handleInputChange}
                    className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="status" className="block text-sm font-medium text-gray-700">Status</label>
                  <select
                    id="status"
                    name="status"
                    value={form.status}
                    onChange={handleInputChange}
                    className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                    required
                  >
                    <option value="scheduled">Agendado</option>
                    <option value="confirmed">Confirmado</option>
                    <option value="completed">Concluído</option>
                    <option value="cancelled">Cancelado</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="notes" className="block text-sm font-medium text-gray-700">Notas</label>
                  <input
                    id="notes"
                    name="notes"
                    value={form.notes}
                    onChange={handleInputChange}
                    className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                  />
                </div>
                <div className="flex space-x-2">
                  <button
                    type="submit"
                    className="flex-1 bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600"
                  >
                    {currentAppointment ? 'Salvar Alterações' : 'Adicionar Agendamento'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 bg-gray-500 text-white py-2 px-4 rounded-md hover:bg-gray-600"
                  >
                    Cancelar
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        <button
          className="mb-6 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white py-2 px-4 rounded-md"
          onClick={() => {
            setCurrentAppointment(null);
            setForm({
              client_id: '',
              professional_id: '',
              service_id: '',
              appointment_date: new Date().toISOString().split('T')[0],
              appointment_time: '09:00',
              status: 'scheduled',
              notes: ''
            });
            setIsModalOpen(true);
          }}
        >
          Adicionar Novo Agendamento
        </button>

        {appointments.length === 0 ? (
          <p className="text-gray-600">
            Nenhum agendamento cadastrado para este salão. Adicione um novo agendamento para começar!
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {appointments.map((appointment) => (
              <div key={appointment.id} className="bg-white p-6 rounded-lg shadow-lg">
                <h3 className="text-lg font-semibold mb-2">
                  Agendamento em {new Date(appointment.appointment_date).toLocaleDateString()} às {appointment.appointment_time}
                </h3>
                <p className="text-gray-700">
                  <strong>Cliente:</strong> {clients.find(c => c.id === appointment.client_id)?.name || 'Desconhecido'}
                </p>
                <p className="text-gray-700">
                  <strong>Profissional:</strong> {professionals.find(p => p.id === appointment.professional_id)?.name || 'Desconhecido'}
                </p>
                <p className="text-gray-700">
                  <strong>Serviço:</strong> {services.find(s => s.id === appointment.service_id)?.name || 'Desconhecido'}
                </p>
                <p className="text-gray-700">
                  <strong>Status:</strong> {appointment.status}
                </p>
                {appointment.notes && (
                  <p className="text-gray-700">
                    <strong>Notas:</strong> {appointment.notes}
                  </p>
                )}
                <div className="mt-4 flex space-x-2">
                  <button
                    onClick={() => handleEditClick(appointment)}
                    className="bg-blue-500 text-white py-1 px-3 rounded hover:bg-blue-600"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => handleDeleteAppointment(appointment.id)}
                    className="bg-red-500 text-white py-1 px-3 rounded hover:bg-red-600"
                  >
                    Excluir
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default AppointmentManagement;

