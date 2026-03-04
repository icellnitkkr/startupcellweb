// Global TypeScript types and interfaces

export interface Event {
    id: string;
    title: string;
    description: string;
    date: Date;
    location: string;
}

export interface Application {
    id: string;
    name: string;
    email: string;
    idea: string;
    status: 'pending' | 'approved' | 'rejected';
}

export interface ContactMessage {
    id: string;
    name: string;
    email: string;
    message: string;
    createdAt: Date;
}
