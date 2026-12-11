// Kiểu dữ liệu nhân việt
export interface Employee {
    id: string;
    fullName: string;
    position: string;
    phone: string;
    email?: string;
    avatar?: string;
    description?: string;
}

// Kiểu dữ liệu thời gian làm việc
export interface WorkingHour {
    day: string;
    time: string;
}

// Kiểu dữ liệu văn phòng
export interface OfficeContact {
    name: string;
    address: string;
    phone: string;
    email: string;
    mapUrl: string;
    workingHours: WorkingHour[];
}