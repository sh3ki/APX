export type Service = {
    id: number;
    name: string;
    slug: string;
    short_description: string;
    description: string;
    image_path: string | null;
    icon: string;
    is_active?: boolean;
    display_order?: number;
};

export type Company = Record<string, string | null | undefined>;

export type SharedPageProps = {
    auth?: { user?: { id: number; name: string; email: string; username?: string | null; profile_picture_path?: string | null } | null };
    flash?: {
        bookingSuccess?: {
            reference: string;
            service: string;
            requestedDate?: string;
            status: string;
        } | null;
        inquirySuccess?: { reference: string } | null;
        success?: string | null;
        error?: string | null;
    };
};
