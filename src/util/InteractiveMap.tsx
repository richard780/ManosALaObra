// src/components/InteractiveMap.tsx
'use client';

import React from 'react';
import useInteractiveMap from '@/hooks/useInteractiveMap';
import InteractiveMapView from '@/components/ui/InteractiveMapView';
import type { IncidentReport } from '@/types';

interface InteractiveMapProps {
  reports: IncidentReport[];
  loading: boolean;
  isMounted: boolean;
  fetchReports: () => Promise<void>;
  defaultCenter: [number, number];
}

export default function InteractiveMap({
  reports,
  loading,
  isMounted,
  fetchReports,
  defaultCenter,
}: InteractiveMapProps) {
  const { mapCenter, getCleanPhone, getWhatsappUrl, getPhotoUrl } = useInteractiveMap(
    reports,
    defaultCenter
  );

  return (
    <InteractiveMapView
      reports={reports}
      loading={loading}
      isMounted={isMounted}
      mapCenter={mapCenter}
      onRefresh={fetchReports}
      getPhotoUrl={getPhotoUrl}
      getCleanPhone={getCleanPhone}
      getWhatsappUrl={getWhatsappUrl}
    />
  );
}
