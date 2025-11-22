import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, User, CheckCircle, XCircle, Edit2, X } from 'lucide-react';
import Card from '../components/ui/Card';
import DataTable from '../components/tables/DataTable';
import { getAppointments, getDoctors, createAppointment, updateAppointment, cancelAppointment } from '../api/apiService';
import { Appointment, Doctor } from '../types';
import { toast } from 'react-hot-toast';
import { useAuthStore } from '../stores/authStore';

const Appointments: React.FC = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const { user } = useAuthStore();
  
  // Booking State
  const [bookData, setBookData] = useState({
    doctorId: '',
    date: '',
    time: '',
    type: 'Consultation' as const
  });

  // Editing State
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingAppt, setEditingAppt] = useState<Appointment | null>(null);

  const refreshData = () => {
      getAppointments().then(setAppointments);
  };

  useEffect(() => {
    refreshData();
    getDoctors().then(setDoctors);
  }, []);

  // Handle Create
  const handleBookSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookData.doctorId || !bookData.date || !bookData.time) {
      toast.error("Please fill all fields");
      return;
    }

    const doctor = doctors.find(d => d.id === bookData.doctorId);
    if (!doctor) return;

    const newAppt = {
      patientId: user?.id || 'guest',
      patientName: user?.name || 'Guest Patient',
      doctorId: doctor.id,
      doctorName: doctor.name,
      date: bookData.date,
      time: bookData.time,
      status: 'Scheduled' as const,
      type: bookData.type
    };

    await createAppointment(newAppt);
    toast.success("Appointment booked successfully!");
    refreshData();
    setBookData({ doctorId: '', date: '', time: '', type: 'Consultation' });
  };

  // Handle Status Update
  const handleStatusChange = async (id: string, status: 'Completed' | 'Cancelled') => {
      await updateAppointment(id, { status });
      toast.success(`Appointment marked as ${status}`);
      refreshData();
  };

  // Handle Edit Open
  const openEdit = (appt: Appointment) => {
      setEditingAppt(appt);
      setIsEditModalOpen(true);
  };

  // Handle Edit Submit
  const handleEditSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!editingAppt) return;
      await updateAppointment(editingAppt.id, {
          date: editingAppt.date,
          time: editingAppt.time,
          type: editingAppt.type
      });
      toast.success("Appointment updated");
      setIsEditModalOpen(false);
      refreshData();
  };

  const selectedDoctor = doctors.find(d => d.id === bookData.doctorId);
  const canManage = user?.role === 'Admin' || user?.role === 'Doctor';

  return (
    <motion.div 
      {...({ initial: { opacity: 0 }, animate: { opacity: 1 } } as any)}
      className="space-y-6"
    >
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-heading font-bold text-slate-800 dark:text-white">Appointments</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Booking Form - Visible to Patient & Admin */}
        {(user?.role === 'Patient' || user?.role === 'Admin') && (
        <div className="lg:col-span-1">
          <Card>
            <h3 className="text-lg font-bold mb-4 text-slate-800 dark:text-white">Book Appointment</h3>
            <form onSubmit={handleBookSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">Select Doctor</label>
                <select 
                  className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:ring-2 ring-primary-500 outline-none transition-all"
                  value={bookData.doctorId}
                  onChange={e => setBookData({...bookData, doctorId: e.target.value})}
                >
                  <option value="">Choose a doctor...</option>
                  {doctors.map(d => (
                    <option key={d.id} value={d.id}>{d.name} - {d.specialization}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">Date</label>
                  <div className="relative">
                    <input 
                      type="date" 
                      className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:ring-2 ring-primary-500 outline-none"
                      value={bookData.date}
                      onChange={e => setBookData({...bookData, date: e.target.value})}
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">Time</label>
                  <select 
                    className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:ring-2 ring-primary-500 outline-none"
                    value={bookData.time}
                    onChange={e => setBookData({...bookData, time: e.target.value})}
                    disabled={!bookData.doctorId}
                  >
                    <option value="">Select time</option>
                    <option value="09:00">09:00 AM</option>
                    <option value="10:00">10:00 AM</option>
                    <option value="11:30">11:30 AM</option>
                    <option value="14:00">02:00 PM</option>
                    <option value="16:30">04:30 PM</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">Type</label>
                <div className="flex gap-4">
                  {['Consultation', 'Checkup', 'Emergency'].map(type => (
                    <label key={type} className="flex items-center gap-2 cursor-pointer">
                      <input 
                        type="radio" 
                        name="type" 
                        value={type}
                        checked={bookData.type === type}
                        onChange={() => setBookData({...bookData, type: type as any})}
                        className="accent-primary-500"
                      />
                      <span className="text-sm text-slate-600 dark:text-slate-300">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              {selectedDoctor && (
                <div className="p-3 bg-primary-50 dark:bg-primary-900/20 rounded-lg text-sm text-primary-700 dark:text-primary-300">
                  Note: {selectedDoctor.name} is available on {selectedDoctor.availability.join(', ')}.
                </div>
              )}

              <button 
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-primary-500 to-secondary-500 text-white rounded-xl font-semibold shadow-lg shadow-primary-500/30 hover:scale-[1.02] active:scale-95 transition-transform"
              >
                Book Appointment
              </button>
            </form>
          </Card>
        </div>
        )}

        {/* Appointments List */}
        <div className={user?.role === 'Doctor' ? "lg:col-span-3" : "lg:col-span-2"}>
          <Card noPadding>
             <div className="p-6 border-b border-slate-100 dark:border-slate-800">
                <h3 className="text-lg font-bold text-slate-800 dark:text-white">Appointments List</h3>
             </div>
             <div className="p-6 pt-0">
                <DataTable<Appointment>
                columns={[
                    { key: 'date', label: 'Date', sortable: true },
                    { key: 'time', label: 'Time' },
                    { key: 'doctorName', label: 'Doctor', sortable: true },
                    { key: 'patientName', label: 'Patient', sortable: true },
                    { key: 'status', label: 'Status', render: (item) => (
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold
                        ${item.status === 'Completed' ? 'bg-green-100 text-green-600' : 
                        item.status === 'Scheduled' ? 'bg-blue-100 text-blue-600' : 'bg-red-100 text-red-600'}
                    `}>
                        {item.status}
                    </span>
                    )},
                ]}
                data={appointments}
                searchKeys={['doctorName', 'patientName']}
                actions={canManage ? (item) => (
                    <div className="flex gap-2">
                        {item.status === 'Scheduled' && (
                            <>
                                <button 
                                    onClick={(e) => { e.stopPropagation(); handleStatusChange(item.id, 'Completed'); }}
                                    className="p-1.5 text-green-500 hover:bg-green-50 rounded transition-colors"
                                    title="Mark Completed"
                                >
                                    <CheckCircle size={18} />
                                </button>
                                <button 
                                    onClick={(e) => { e.stopPropagation(); handleStatusChange(item.id, 'Cancelled'); }}
                                    className="p-1.5 text-red-500 hover:bg-red-50 rounded transition-colors"
                                    title="Cancel"
                                >
                                    <XCircle size={18} />
                                </button>
                                <button 
                                    onClick={(e) => { e.stopPropagation(); openEdit(item); }}
                                    className="p-1.5 text-blue-500 hover:bg-blue-50 rounded transition-colors"
                                    title="Edit Details"
                                >
                                    <Edit2 size={18} />
                                </button>
                            </>
                        )}
                    </div>
                ) : undefined}
                />
            </div>
          </Card>
        </div>
      </div>

      {/* Edit Modal */}
      <AnimatePresence>
        {isEditModalOpen && editingAppt && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                <motion.div 
                    {...({
                      initial: { opacity: 0, scale: 0.95 },
                      animate: { opacity: 1, scale: 1 },
                      exit: { opacity: 0, scale: 0.95 }
                    } as any)}
                    className="w-full max-w-md bg-white dark:bg-dark-card rounded-2xl shadow-2xl p-6"
                >
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="font-bold text-lg">Reschedule Appointment</h3>
                        <button onClick={() => setIsEditModalOpen(false)}><X size={24} /></button>
                    </div>
                    <form onSubmit={handleEditSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm mb-1">Date</label>
                            <input 
                                type="date" 
                                value={editingAppt.date} 
                                onChange={e => setEditingAppt({...editingAppt, date: e.target.value})}
                                className="w-full p-2 border rounded dark:bg-slate-800 dark:border-slate-700"
                            />
                        </div>
                         <div>
                            <label className="block text-sm mb-1">Time</label>
                            <input 
                                type="time" 
                                value={editingAppt.time} 
                                onChange={e => setEditingAppt({...editingAppt, time: e.target.value})}
                                className="w-full p-2 border rounded dark:bg-slate-800 dark:border-slate-700"
                            />
                        </div>
                        <button type="submit" className="w-full py-2 bg-primary-500 text-white rounded font-medium">
                            Update Appointment
                        </button>
                    </form>
                </motion.div>
            </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Appointments;