export interface ProjectCardData {
	name: string;
	description: string;
	progress: number;
	status: string;
	manager: string;
	budget: string;
	tab: string;
	startDate: string;
	endDate: string;
	approval: (approved: boolean) => void;
}

export interface Donar {
	projectId: string,
	spocPerson: string,
     spocPersonMobile: string;
	spocPersonEmail: string,
	spocPersonDesignation: string,
	donorType: string,
	fundType: string,
	donorTypeName?: string;
	fundTypeName?: string;
}

export interface FilterType {
	status?: 'pending' | 'active' | 'completed' | 'rejected',
	limit: number | null,
	page: number | null,
	total: number | null,
}

export interface LocationForm {
	village: string;
	block: string;
	district: string;
	state: string;
	communityData: string;
}