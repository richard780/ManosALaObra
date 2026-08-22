import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { IncidentReport } from '@/types';

export const defaultMapCenter: [number, number] = [4.5709, -74.2973];

export default function useMapWrapper() {
	const [reports, setReports] = useState<IncidentReport[]>([]);
	const [loading, setLoading] = useState(true);
	const [isMounted, setIsMounted] = useState(false);

	const fetchReports = async () => {
		setLoading(true);

		try {
			const { data, error } = await supabase
				.from('incident_reports')
				.select('*, report_images(image_url)')
				.order('created_at', { ascending: false });

			if (error) throw error;

			setReports(data || []);
		} catch (err) {
			console.error('Error al cargar los puntos en el mapa:', err);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		setIsMounted(true);
		fetchReports();
	}, []);

	return {
		reports,
		loading,
		isMounted,
		fetchReports,
		defaultCenter: defaultMapCenter,
	};
}
