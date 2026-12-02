export declare const registerUser: (name: string, email: string, password: string, role?: string) => Promise<{
    user: any;
    token: string;
}>;
export declare const loginUser: (email: string, password: string) => Promise<{
    user: any;
    token: string;
}>;
