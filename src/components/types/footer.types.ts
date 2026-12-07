// Kiểu dữ liệu nhận diện thương hiệu
export interface FooterBrandData {
    name: string;
    logo: string;
    slogan: string;
    description: string;
}

// Kiểu dữ liệu thông tin pháp nhân
export interface FooterCompanyData {
    companyName: string;
    taxCode: string;
    address: string;
}

// Kiểu dữ liệu liên kết điều hướng
export interface FooterLink {
    label: string;
    path: string;
}

// Kiểu dữ liệu thời gian làm việc
export interface WorkingHour {
    day: string;
    time: string;
    isClosed: boolean;
}

// Kiểu dữ liệu thông tin liên hệ
export interface FooterContactData {
    phone: string;
    email: string;
    workingHours: WorkingHour[];
}

// Kiểu dữ liệu mạng xã hội
export interface FooterSocialLink {
    platform: "facebook" | "zalo";
    label: string;
    url: string;
}
