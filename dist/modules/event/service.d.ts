export declare const createEvent: (organizerId: number, title: string, description: string, category: string, date: string, location: string, totalSeats: number, price: number) => Promise<any>;
export declare const getAllEvents: (searchTerm?: string) => Promise<any[]>;
export declare const getEventById: (eventId: number) => Promise<any>;
export declare const updateEvent: (eventId: number, updaterId: number, updates: {
    title?: string;
    description?: string;
    category?: string;
    date?: string;
    location?: string;
    total_seats?: number;
    price?: number;
}) => Promise<any>;
export declare const deleteEvent: (eventId: number, deleterId: number) => Promise<{
    success: boolean;
    message: string;
}>;
