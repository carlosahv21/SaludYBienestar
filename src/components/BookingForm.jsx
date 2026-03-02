import { useState } from 'react';
import { supabase } from '../lib/supabase';

export default function BookingForm() {
    const [formData, setFormData] = useState({
        especialidad: 'Medicina General',
        fecha: '',
        hora: ''
    });
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState(null);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setSuccess(false);

        try {
            // Validaciones básicas
            if (!formData.fecha || !formData.hora) {
                throw new Error('Por favor completa todos los campos.');
            }

            const { error: sbError } = await supabase
                .from('citas')
                .insert([
                    { 
                        especialidad: formData.especialidad, 
                        fecha: formData.fecha, 
                        hora: formData.hora 
                    }
                ]);

            if (sbError) throw sbError;

            setSuccess(true);
            setFormData({
                especialidad: 'Medicina General',
                fecha: '',
                hora: ''
            });
        } catch (err) {
            setError(err.message || 'Hubo un error al agendar la cita.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <form className="space-y-6" onSubmit={handleSubmit}>
            {success && (
                <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative" role="alert">
                    <span className="block sm:inline">¡Cita agendada con éxito!</span>
                </div>
            )}
            {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
                    <span className="block sm:inline">{error}</span>
                </div>
            )}
            
            <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-wider text-slate-500">Especialidad</label>
                <select 
                    name="especialidad"
                    value={formData.especialidad}
                    onChange={handleChange}
                    className="w-full bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-primary py-4 px-4 text-slate-900"
                >
                    <option>Medicina General</option>
                    <option>Pediatría</option>
                    <option>Cardiología</option>
                    <option>Ginecología</option>
                </select>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-wider text-slate-500">Fecha</label>
                    <input 
                        type="date" 
                        name="fecha"
                        value={formData.fecha}
                        onChange={handleChange}
                        className="w-full bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-primary py-4 px-4 text-slate-900" 
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-wider text-slate-500">Hora</label>
                    <input 
                        type="time" 
                        name="hora"
                        value={formData.hora}
                        onChange={handleChange}
                        className="w-full bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-primary py-4 px-4 text-slate-900" 
                    />
                </div>
            </div>
            
            <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-primary hover:bg-primary/90 text-slate-900 py-4 rounded-xl font-black transition-all shadow-lg shadow-primary/20 disabled:opacity-50"
            >
                {loading ? 'Procesando...' : 'Confirmar Pre-Cita'}
            </button>
        </form>
    );
}
