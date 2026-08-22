'use client';

import {
  HardHat,
  PlusCircle,
  MessageCircle,
  MapPin,
  Briefcase,
  Search,
  Loader2,
  X,
  CheckCircle,
} from 'lucide-react';
import { UIButton, UICard, UIInput, UILabel, UISelect, UITextarea } from '@/components/ui';
import type { Contractor } from '@/hooks/useProfessionalDirectory';

type ProfessionalFormData = {
  fullName: string;
  specialty: string;
  phone: string;
  city: string;
  experienceYears: number;
  description: string;
};

type ProfessionalDirectoryViewProps = {
  loading: boolean;
  selectedSpecialty: string;
  searchTerm: string;
  showModal: boolean;
  form: ProfessionalFormData;
  submitting: boolean;
  filteredContractors: Contractor[];
  specialties: readonly string[];
  onSelectedSpecialtyChange: (value: string) => void;
  onSearchTermChange: (value: string) => void;
  onOpenModal: () => void;
  onCloseModal: () => void;
  onFormFieldChange: <K extends keyof ProfessionalFormData>(
    field: K,
    value: ProfessionalFormData[K]
  ) => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
};

export default function ProfessionalDirectoryView({
  loading,
  selectedSpecialty,
  searchTerm,
  showModal,
  form,
  submitting,
  filteredContractors,
  specialties,
  onSelectedSpecialtyChange,
  onSearchTermChange,
  onOpenModal,
  onCloseModal,
  onFormFieldChange,
  onSubmit,
}: ProfessionalDirectoryViewProps) {
  return (
    <div className="w-full max-w-5xl mx-auto space-y-6">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-11 h-11 rounded-xl bg-mint-100 flex items-center justify-center shrink-0">
            <HardHat className="text-mint-600 w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">Directorio de Maestros y Especialistas</h2>
            <p className="text-slate-500 text-sm mt-1">
              Encuentra profesionales de la construcción evaluados y disponibles para reparaciones y reconstrucción.
            </p>
          </div>
        </div>

        <UIButton onClick={onOpenModal} size="md" className="shrink-0" leftIcon={<PlusCircle className="w-4 h-4" />}>
          Registrarme como Profesional
        </UIButton>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex flex-col md:flex-row gap-3">
        <UIInput
          type="text"
          placeholder="Buscar por nombre, ciudad o especialidad..."
          value={searchTerm}
          onChange={(e) => onSearchTermChange(e.target.value)}
          icon={<Search className="w-4 h-4" />}
          className="flex-1"
        />

        <UISelect
          value={selectedSpecialty}
          onChange={(e) => onSelectedSpecialtyChange(e.target.value)}
          className="md:w-64"
        >
          {specialties.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </UISelect>
      </div>

      {loading ? (
        <div className="text-center py-12 text-slate-400 flex items-center justify-center gap-2">
          <Loader2 className="w-5 h-5 animate-spin text-mint-500" />
          Cargando profesionales...
        </div>
      ) : filteredContractors.length === 0 ? (
        <div className="bg-white border border-slate-100 rounded-2xl p-8 text-center text-slate-500">
          <HardHat className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <p className="font-medium text-slate-700">No se encontraron profesionales con ese criterio.</p>
          <p className="text-xs text-slate-400 mt-1">Prueba cambiando el filtro o la palabra de búsqueda.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredContractors.map((person) => {
            const cleanPhone = person.phone ? person.phone.replace(/\D/g, '') : '';
            const whatsappUrl = `https://wa.me/57${cleanPhone}?text=${encodeURIComponent(
              `Hola ${person.full_name}, vi tu perfil en Manos A La Obra .co y me interesa solicitar una cotizacion de tus servicios de ${person.specialty}.`
            )}`;

            return (
              <div
                key={person.id}
                className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-bold text-slate-900 text-base leading-tight">{person.full_name}</h3>
                      <span className="inline-block mt-1 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-mint-100 text-mint-950">
                        {person.specialty}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                    {person.description || 'Profesional disponible para trabajos de construcción y reparaciones.'}
                  </p>

                  <div className="space-y-1.5 pt-2 border-t border-slate-100 text-xs text-slate-500">
                    <p className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      <span>{person.city || 'Ubicación no especificada'}</span>
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Briefcase className="w-3.5 h-3.5 text-slate-400" />
                      <span>
                        {person.experience_years} {person.experience_years === 1 ? 'año' : 'años'} de experiencia
                      </span>
                    </p>
                  </div>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2 px-3 bg-mint-600 hover:bg-mint-600/90 text-white font-semibold text-xs rounded-xl flex items-center justify-center gap-2 shadow-sm transition no-underline"
                >
                  <MessageCircle className="w-4 h-4" />
                  Contactar por WhatsApp
                </a>
              </div>
            );
          })}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <UICard className="max-w-lg w-full shadow-2xl overflow-hidden border-slate-100">
            <div className="p-4 bg-white border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-bold text-lg flex items-center gap-2 text-slate-900">
                <HardHat className="w-5 h-5 text-mint-600" />
                Registro de Maestro / Profesional
              </h3>
              <button
                onClick={onCloseModal}
                aria-label="Cerrar"
                className="text-slate-400 hover:text-slate-700 hover:bg-slate-100 p-1.5 rounded-full transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={onSubmit} className="p-6 space-y-4">
              <div>
                <UILabel required>Nombre completo</UILabel>
                <UIInput
                  type="text"
                  required
                  value={form.fullName}
                  onChange={(e) => onFormFieldChange('fullName', e.target.value)}
                  placeholder="Ej: Pedro Martínez"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <UILabel required>Especialidad</UILabel>
                  <UISelect
                    value={form.specialty}
                    onChange={(e) => onFormFieldChange('specialty', e.target.value)}
                  >
                    {specialties.filter((s) => s !== 'Todos').map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </UISelect>
                </div>

                <div>
                  <UILabel required>WhatsApp / Teléfono</UILabel>
                  <UIInput
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => onFormFieldChange('phone', e.target.value)}
                    placeholder="Ej: 3101234567"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <UILabel required>Ciudad / Municipio</UILabel>
                  <UIInput
                    type="text"
                    required
                    value={form.city}
                    onChange={(e) => onFormFieldChange('city', e.target.value)}
                    placeholder="Ej: Cali, Valle"
                  />
                </div>

                <div>
                  <UILabel>Años de experiencia</UILabel>
                  <UIInput
                    type="number"
                    min="1"
                    max="50"
                    value={form.experienceYears}
                    onChange={(e) => onFormFieldChange('experienceYears', Number(e.target.value))}
                  />
                </div>
              </div>

              <div>
                <UILabel>Descripción de tus servicios / Herramientas</UILabel>
                <UITextarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => onFormFieldChange('description', e.target.value)}
                  placeholder="Ej: Especialista en reforzamiento de columnas, instalación de tubería PVC y arreglo de grietas..."
                  className="min-h-0"
                />
              </div>

              <div className="pt-2 flex gap-2">
                <UIButton type="button" onClick={onCloseModal} variant="ghost" className="w-1/2">
                  Cancelar
                </UIButton>
                <UIButton
                  type="submit"
                  disabled={submitting}
                  className="w-1/2"
                  leftIcon={submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle className="w-4 h-4" />}
                >
                  {submitting ? 'Guardando...' : 'Registrar'}
                </UIButton>
              </div>
            </form>
          </UICard>
        </div>
      )}
    </div>
  );
}