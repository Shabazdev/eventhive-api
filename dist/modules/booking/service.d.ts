export declare const bookTickets: (eventId: number, attendeeId: number, ticketsBooked: number) => Promise<any>;
export declare const getUserBookings: (userId: number) => Promise<any[]>;
export declare const cancelBooking: (bookingId: number, userId: number) => Promise<any>;
