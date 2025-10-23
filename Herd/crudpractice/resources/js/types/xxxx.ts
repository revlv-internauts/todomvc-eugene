// resources/js/types/index.ts

export interface Book {
    id: number;
    title: string;
    description: string;
    author_id: number;
    author?: Author;
    created_at?: string;
    updated_at?: string;
    deleted_at?: string | null;
}

export interface Author {
    id: number;
    name: string;
    email: string;
    created_at?: string;
    updated_at?: string;
}

// You can also export other types here
export interface User {
    id: number;
    name: string;
    email: string;
    avatar?: string;
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;
}