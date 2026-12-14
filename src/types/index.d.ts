import { ReactNode } from 'react';

export interface Auth {
    user: User;
}

export interface SharedData {
    name: string;
    quote: { message: string; author: string };
    auth: Auth;
    [key: string]: unknown;
}

export interface User {
    id: number;
    name: string;
    email: string;
    avatar?: string;
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;
    [key: string]: unknown; // This allows for additional properties...
}

export interface ButtonProps {
    children: ReactNode;
    href?: string;
}

export interface PersonProps {
    name: string;
    role: string;
    image: string;
    link?: string;
}

export interface SponsorProps {
    name: string;
    logo: string;
    url?: string;
}

export interface ShceduleTableItemProps {
    time: string;
    total: string;
    title: string;
    description: string;
}
