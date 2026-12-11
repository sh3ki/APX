export type Booking = {
    id: number;
    reference_number: string;
    status: string;
    service?: { name: string };
    created_at?: string;
    requested_date?: string;
    scheduled_at_local?: string | null;
    operation_type?: string;
    company_name?: string;
    contact_person?: string;
    email?: string;
    phone?: string;
    container_count?: number;
    container_size?: string;
    container_type?: string;
    cargo_type?: string;
    origin_location?: string;
    destination_location?: string;
    truck_arrangement?: string;
    requested_at?: string;
    containers?: { container_number?: string }[];
    status_history?: {
        previous_status?: string;
        new_status: string;
        notes?: string;
        created_at: string;
        user?: { name: string };
    }[];
};
export type Inquiry = {
    id: number;
    reference_number: string;
    full_name: string;
    company_name?: string;
    email: string;
    phone?: string;
    inquiry_type: string;
    status: string;
    created_at?: string;
    message?: string;
};
export type Paginated<T> = {
    data: T[];
    current_page: number;
    last_page: number;
    links: { url: string | null; label: string; active: boolean }[];
};
