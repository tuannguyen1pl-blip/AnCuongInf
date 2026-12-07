export interface Employee {
    id: string;
    fullname: string;
    position: string;
    role: "manager" | "sales";
    phone: string;
    email?: string;
    zalo?: string;
    avatar?: string;
    responsibility?: string;
}