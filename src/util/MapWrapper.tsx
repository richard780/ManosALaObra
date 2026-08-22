// src/components/MapWrapper.tsx
'use client';

import dynamic from 'next/dynamic';
import useMapWrapper from '@/hooks/useMapWrapper';
import MapLoadingView from '@/components/ui/MapLoadingView';

const InteractiveMap = dynamic(() => import('@/util/InteractiveMap'), {
  ssr: false,
  loading: () => <MapLoadingView />,
});

export default function MapWrapper() {
  const { reports, loading, isMounted, fetchReports, defaultCenter } = useMapWrapper();

  return (
    <InteractiveMap
      reports={reports}
      loading={loading}
      isMounted={isMounted}
      fetchReports={fetchReports}
      defaultCenter={defaultCenter}
    />
  );
}