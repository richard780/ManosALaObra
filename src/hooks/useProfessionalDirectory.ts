import { useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { supabase } from '@/lib/supabase';

export interface Contractor {
  id: string;
  full_name: string;
  specialty: string;
  phone: string;
  city: string;
  experience_years: number;
  description: string;
  created_at: string;
}

export const SPECIALTIES = [
  'Todos',
  'Albañilería y Estructuras',
  'Plomería / Fontanería',
  'Electricidad',
  'Carpintería',
  'Pintura y Acabados',
  'Techos y Cubiertas',
  'Ingeniería / Arquitectura',
] as const;

type ProfessionalFormState = {
  fullName: string;
  specialty: string;
  phone: string;
  city: string;
  experienceYears: number;
  description: string;
};

const initialFormState: ProfessionalFormState = {
  fullName: '',
  specialty: 'Albañilería y Estructuras',
  phone: '',
  city: '',
  experienceYears: 3,
  description: '',
};

export default function useProfessionalDirectory() {
  const [contractors, setContractors] = useState<Contractor[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSpecialty, setSelectedSpecialty] = useState('Todos');
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState<ProfessionalFormState>(initialFormState);

  const setField = <K extends keyof ProfessionalFormState>(
    field: K,
    value: ProfessionalFormState[K]
  ) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const resetForm = () => {
    setForm(initialFormState);
  };

  const fetchContractors = async () => {
    setLoading(true);

    try {
      const { data, error } = await supabase
        .from('professionals')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      setContractors(data || []);
    } catch (err) {
      console.error('Error al cargar profesionales:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContractors();
  }, []);

  const filteredContractors = useMemo(() => {
    return contractors.filter((item) => {
      const matchesSpecialty =
        selectedSpecialty === 'Todos' || item.specialty === selectedSpecialty;

      const matchesSearch =
        item.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description?.toLowerCase().includes(searchTerm.toLowerCase());

      return matchesSpecialty && matchesSearch;
    });
  }, [contractors, selectedSpecialty, searchTerm]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const { error } = await supabase.from('professionals').insert([
        {
          full_name: form.fullName,
          specialty: form.specialty,
          phone: form.phone,
          city: form.city,
          experience_years: Number(form.experienceYears),
          description: form.description,
        },
      ]);

      if (error) throw error;

      resetForm();
      setShowModal(false);
      await fetchContractors();
    } catch (err) {
      console.error('Error al registrar profesional:', err);
      alert('Error al completar el registro. Inténtalo de nuevo.');
    } finally {
      setSubmitting(false);
    }
  };

  return {
    contractors,
    loading,
    selectedSpecialty,
    setSelectedSpecialty,
    searchTerm,
    setSearchTerm,
    showModal,
    setShowModal,
    form,
    setField,
    submitting,
    filteredContractors,
    handleSubmit,
    fetchContractors,
    resetForm,
    SPECIALTIES,
  };
}
