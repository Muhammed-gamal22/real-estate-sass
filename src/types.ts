export type PropertyType = {
    id: number,
    "property-name": string,
    "location": string,
    "property-type": string,
    beds: number,
    baths: number,
    area: number,
    price: number,
    status: string,
    image: string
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
    num_of_units: number,
    location_lat: number,
    project_start_date: string,
    location_lng: number,
    project_budget: number,
    project_status: string,
    num_of_sold_units: number,
    project_manager: string,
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