export type PropertyType = {
    _id: string,
    company_id: string,
    property_name: string,
    property_type: string,
    property_status: string,
    property_location: string,
    property_location_lat: number,
    property_location_lng: number,
    property_description: string,
    property_beds: number,
    property_baths: number,
    isLatest?: boolean,
    property_other_type: string,
    property_space: number,
    property_price: number,
    property_photos: [{
        url: string,
        public_id: string
    }]
}

export type ChildrenType = {
    children: React.ReactNode
}
export interface ErrorResponse {
    status: string;
    message: string;
}
export interface ProjectType {
    _id: string,
    company_id: string,
    project_name: string,
    project_location: string,
    project_delivery_date: string,
    location_lat: number,
    project_start_date: string,
    location_lng: number,
    project_budget: number,
    project_status: string,
    project_manager: string,
    totalUnits: number,
    soldUnits: number,
    progress: number,
    totalPrice: number,
    project_type: {
        _id: string,
        label: string
    },
    project: ProjectType
}
export interface UnitType {
    _id: string,
    company_id: string,
    project_name: string,
    unit_name: string,
    unit_status: string,
    unit_type: string,
    unit_space: string,
    unit_price: string,
}

export interface ClientType {
    _id?: string;
    company_id?: string;
    client_name: string;
    client_phone: string;
    client_email?: string;
    client_address?: string;
    property_interest?: string;
    source?: string;
    stage?: string;
    notes?: string;
    createdAt?: string;
}

export interface UserType {
    _id?: string;
    company_id?: string;
    user_name: string;
    user_email: string;
    user_password?: string;
    phone?: string;
    user_role: string;
    user_status?: string;
    last_login?: string;
    createdAt?: string;
}
export interface ProfileType {
    _id?: string;
    name?: string;
    email?: string;
    phone?: string;
    address?: string;
    commercial_register?: string;
    status?: string;
    renewal_date?: string;
    akar_number?: string;
    client_number?: string;
    created_at?: string;
}
export interface ChangePasswordFormValues {
    current_password: string,
    new_password: string,
    confirm_new_password: string
}