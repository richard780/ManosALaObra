import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { supabase } from '@/lib/supabase';

type ReportFormState = {
  reporterName: string;
  reporterPhone: string;
  title: string;
  description: string;
  address: string;
  city: string;
  latitude: string;
  longitude: string;
  file: File | null;
  previewUrl: string | null;
};

export default function useReportForm() {
  // Estado centralizado del formulario
  const [form, setForm] = useState<ReportFormState>({
    reporterName: '',
    reporterPhone: '',
    title: '',
    description: '',
    address: '',
    city: '',
    latitude: '',
    longitude: '',
    file: null,
    previewUrl: null,
  });

  // Estados de interfaz y feedback
  const [isLocating, setIsLocating] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Actualiza cualquier campo del formulario sin repetir setters
  const setField = <K extends keyof ReportFormState>(field: K, value: ReportFormState[K]) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Reinicia el formulario completo
  const resetForm = () => {
    setForm({
      reporterName: '',
      reporterPhone: '',
      title: '',
      description: '',
      address: '',
      city: '',
      latitude: '',
      longitude: '',
      file: null,
      previewUrl: null,
    });
  };

  // Captura la ubicación GPS del navegador/celular
  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      setErrorMessage('Tu navegador no soporta la detección de ubicación GPS.');
      return;
    }

    setIsLocating(true);
    setErrorMessage(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setField('latitude', position.coords.latitude.toFixed(6));
        setField('longitude', position.coords.longitude.toFixed(6));
        setIsLocating(false);
      },
      (error) => {
        console.error('Error GPS:', error);
        setErrorMessage(
          'No pudimos obtener tu ubicación automáticamente. Por favor, asegúrate de activar el GPS o escribe la dirección.'
        );
        setIsLocating(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  // Previsualiza la foto seleccionada
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    setField('file', selectedFile);
    setField('previewUrl', URL.createObjectURL(selectedFile));
  };

  // Guarda el reporte en Supabase
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    // Validaciones básicas
    if (!form.file) {
      setErrorMessage('Por favor, adjunta o toma una foto del daño.');
      return;
    }

    if (!form.latitude || !form.longitude) {
      setErrorMessage(
        'Es necesario capturar las coordenadas GPS para ubicar el inmueble en el mapa.'
      );
      return;
    }

    try {
      setIsSubmitting(true);

      // 1. Subir imagen a Supabase Storage
      const fileExt = form.file.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
      const filePath = `reportes/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('danos-fotos')
        .upload(filePath, form.file);

      if (uploadError) {
        throw new Error(`Error al subir imagen: ${uploadError.message}`);
      }

      // 2. Obtener URL pública de la foto
      const { data: publicUrlData } = supabase.storage
        .from('danos-fotos')
        .getPublicUrl(filePath);

      const imageUrl = publicUrlData.publicUrl;

      // 3. Analizar la imagen con IA si el endpoint está disponible
      let computedSeverity = 'MODERADO';

      try {
        const aiResponse = await fetch('/api/analyze-damage', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ imageUrl }),
        });

        if (aiResponse.ok) {
          const aiData = await aiResponse.json();
          if (aiData.analysis?.severity) {
            computedSeverity = aiData.analysis.severity;
          }
        }
      } catch (aiErr) {
        console.warn(
          'No se pudo completar el análisis de IA, se asignará valor por defecto:',
          aiErr
        );
      }

      // 4. Insertar el reporte principal
      const { data: reportData, error: reportError } = await supabase
        .from('incident_reports')
        .insert([
          {
            name: form.reporterName,
            contact_phone: form.reporterPhone,
            title: form.title,
            description: form.description,
            address: form.address,
            city: form.city,
            latitude: parseFloat(form.latitude),
            longitude: parseFloat(form.longitude),
            ai_severity: computedSeverity,
          },
        ])
        .select('id')
        .single();

      if (reportError) {
        throw new Error(`Error al guardar reporte: ${reportError.message}`);
      }

      // 5. Vincular la foto del reporte
      const { error: imageError } = await supabase.from('report_images').insert([
        {
          report_id: reportData.id,
          image_url: imageUrl,
        },
      ]);

      if (imageError) {
        throw new Error(`Error al vincular la foto: ${imageError.message}`);
      }

      setIsSubmitted(true);
    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || 'Ocurrió un error inesperado al enviar el reporte.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    form,
    setField,
    isLocating,
    isSubmitting,
    errorMessage,
    isSubmitted,
    setIsSubmitted,
    handleGetLocation,
    handleFileChange,
    handleSubmit,
    resetForm,
  };
}