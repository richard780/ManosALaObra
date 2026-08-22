'use client';

import {
  MapPin,
  Camera,
  User,
  Phone,
  Home,
  AlertTriangle,
  CheckCircle2,
  Loader2,
  Upload,
} from 'lucide-react';
import {
  UIButton,
  UICard,
  UIInlineAlert,
  UIInput,
  UILabel,
  UISection,
  UITextarea,
} from '@/components/ui';

type ReportFormViewProps = {
  reporterName: string;
  reporterPhone: string;
  title: string;
  description: string;
  address: string;
  city: string;
  latitude: string;
  longitude: string;
  previewUrl: string | null;
  isLocating: boolean;
  isSubmitting: boolean;
  errorMessage: string | null;
  isSubmitted: boolean;
  onFieldChange: (field: string, value: string) => void;
  onGetLocation: () => void;
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  onResetSubmitState: () => void;
};

export default function ReportFormView({
  reporterName,
  reporterPhone,
  title,
  description,
  address,
  city,
  latitude,
  longitude,
  previewUrl,
  isLocating,
  isSubmitting,
  errorMessage,
  isSubmitted,
  onFieldChange,
  onGetLocation,
  onFileChange,
  onSubmit,
  onResetSubmitState,
}: ReportFormViewProps) {
  if (isSubmitted) {
    return (
      <UICard className="max-w-lg mx-auto my-8 p-6 border-green-100 text-center shadow-lg">
        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 size={36} />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">¡Reporte Registrado!</h2>
        <p className="text-gray-600 mb-6 text-sm">
          Tu reporte ha sido publicado. Los maestros de obra y la comunidad en tu zona podran ver la informacion para ayudarte.
        </p>
        <UIButton onClick={onResetSubmitState} fullWidth size="lg" className="font-medium">
          Hacer otro reporte
        </UIButton>
      </UICard>
    );
  }

  return (
    <UICard className="max-w-xl mx-auto my-6 p-6">
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
        <div className="p-3 bg-orange-100 text-orange-600 rounded-xl">
          <AlertTriangle size={24} />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-800">Reportar Inmueble Afectado</h2>
          <p className="text-xs text-gray-500">Ingresa la informacion detallada para que los profesionales puedan contactarte.</p>
        </div>
      </div>

      {errorMessage && (
        <UIInlineAlert>
          <AlertTriangle size={18} className="shrink-0 mt-0.5" />
          <span>{errorMessage}</span>
        </UIInlineAlert>
      )}

      <form onSubmit={onSubmit} className="space-y-5">
        <UISection>
          <h3 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
            <User size={16} className="text-orange-600" />
            Datos de la persona afectada
          </h3>

          <div>
            <UILabel required>Nombre completo</UILabel>
            <UIInput
              type="text"
              required
              placeholder="Ej: Carlos Mendoza"
              value={reporterName}
              onChange={(e) => onFieldChange('reporterName', e.target.value)}
            />
          </div>

          <div>
            <UILabel required>Telefono o WhatsApp de contacto</UILabel>
            <UIInput
              type="tel"
              required
              placeholder="Ej: 3001234567"
              value={reporterPhone}
              onChange={(e) => onFieldChange('reporterPhone', e.target.value)}
              icon={<Phone size={16} />}
            />
          </div>
        </UISection>

        <UISection>
          <h3 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
            <Home size={16} className="text-orange-600" />
            Ubicacion del inmueble
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <UILabel required>Ciudad / Municipio</UILabel>
              <UIInput
                type="text"
                required
                placeholder="Ej: Cali"
                value={city}
                onChange={(e) => onFieldChange('city', e.target.value)}
              />
            </div>

            <div>
              <UILabel required>Direccion / Barrio</UILabel>
              <UIInput
                type="text"
                required
                placeholder="Ej: Calle 5 #23-45, Barrio San Fernando"
                value={address}
                onChange={(e) => onFieldChange('address', e.target.value)}
              />
            </div>
          </div>

          <div className="pt-2 border-t border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-gray-600">Coordenadas exactas para el mapa *</span>
              {latitude && longitude && (
                <span className="text-xs text-green-600 font-medium flex items-center gap-1">
                  <CheckCircle2 size={12} /> GPS Capturado
                </span>
              )}
            </div>

            <UIButton type="button" onClick={onGetLocation} disabled={isLocating} variant="outline" size="sm" fullWidth>
              {isLocating ? (
                <>
                  <Loader2 size={14} className="animate-spin" /> Obteniendo ubicacion GPS...
                </>
              ) : (
                <>
                  <MapPin size={14} /> Detectar mi ubicacion actual con GPS
                </>
              )}
            </UIButton>

            {latitude && longitude && (
              <p className="mt-2 text-[11px] text-gray-500 text-center">Lat: {latitude} | Long: {longitude}</p>
            )}
          </div>
        </UISection>

        <div className="space-y-4">
          <div>
            <UILabel required className="text-gray-700">Titulo del dano o afectacion</UILabel>
            <UIInput
              type="text"
              required
              placeholder="Ej: Grieta en pared frontal de la fachada"
              value={title}
              onChange={(e) => onFieldChange('title', e.target.value)}
              className="bg-transparent"
            />
          </div>

          <div>
            <UILabel className="text-gray-700">Descripcion detallada</UILabel>
            <UITextarea
              rows={3}
              placeholder="Menciona si hay riesgo de caida, desprendimiento de baldosas, fisuras en columnas, etc."
              value={description}
              onChange={(e) => onFieldChange('description', e.target.value)}
            />
          </div>

          <div>
            <UILabel required className="text-gray-700">Fotografia del dano</UILabel>
            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-dashed border-gray-300 rounded-xl hover:border-orange-400 transition bg-gray-50 relative">
              <input
                type="file"
                accept="image/*"
                capture="environment"
                onChange={onFileChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />

              {previewUrl ? (
                <div className="text-center space-y-2">
                  <img src={previewUrl} alt="Vista previa del dano" className="max-h-48 rounded-lg mx-auto object-cover border" />
                  <p className="text-xs text-orange-600 font-medium">Haz clic o toca para cambiar la foto</p>
                </div>
              ) : (
                <div className="text-center space-y-2">
                  <Camera size={32} className="mx-auto text-gray-400" />
                  <div className="text-xs text-gray-600">
                    <span className="font-semibold text-orange-600">Toma una foto</span> o sube una imagen
                  </div>
                  <p className="text-[10px] text-gray-400">PNG, JPG o WEBP hasta 10MB</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <UIButton type="submit" disabled={isSubmitting} fullWidth size="lg">
          {isSubmitting ? (
            <>
              <Loader2 size={18} className="animate-spin" /> Guardando reporte y subiendo foto...
            </>
          ) : (
            <>
              <Upload size={18} /> Publicar Reporte de Dano
            </>
          )}
        </UIButton>
      </form>
    </UICard>
  );
}
