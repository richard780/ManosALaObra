import { useMemo } from 'react';
import type { IncidentReport } from '@/types';

export default function useInteractiveMap(
  reports: IncidentReport[],
  defaultCenter: [number, number]
) {
  const mapCenter = useMemo<[number, number]>(() => {
    if (reports.length === 0) {
      return defaultCenter;
    }

    return [reports[0].latitude, reports[0].longitude];
  }, [reports, defaultCenter]);

  const getCleanPhone = (phone: string | null | undefined) => {
    return phone ? phone.replace(/\D/g, '') : '';
  };

  const getWhatsappUrl = (report: IncidentReport) => {
    const cleanPhone = getCleanPhone(report.reporter_phone);

    if (!cleanPhone) {
      return '';
    }

    const text = `Hola ${report.reporter_name}, vi tu reporte de daño "${report.title}" en Manos A La Obra y quiero ofrecerte ayuda.`;

    return `https://wa.me/57${cleanPhone}?text=${encodeURIComponent(text)}`;
  };

  const getPhotoUrl = (report: IncidentReport) => {
    return report.report_images?.[0]?.image_url;
  };

  return {
    mapCenter,
    getCleanPhone,
    getWhatsappUrl,
    getPhotoUrl,
  };
}