export interface ReportImage {
	image_url: string;
}

export interface IncidentReport {
	id: string;
	title: string;
	description: string;
	address: string;
	city: string;
	latitude: number;
	longitude: number;
	ai_severity: string;
	reporter_name: string;
	reporter_phone: string;
	created_at: string;
	report_images?: ReportImage[];
}
