export interface Auth {
    user: User;
}

export type AppPageProps<T extends Record<string, unknown> = Record<string, unknown>> = T & {
    name: string;
    quote: { message: string; author: string };
    auth: Auth;
};

export interface User {
    id: number;
    name: string;
    email: string;
    avatar?: string;
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;
}

export interface Integration {
    id: number | string;
    name: string;
    image: string;
    description?: string;
}

export interface Configuration {
    id: number | string;
    origin_id: number | string;
    destination_id: number | string;
}
