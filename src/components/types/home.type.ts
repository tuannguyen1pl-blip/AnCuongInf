// Các loại icon được sử dụng trong tiện ích
export type QuickAccessIcon = 
| "company"
| "invoice"
| "payment"
| "document"
| "contact";

// Cấu trúc dữ liệu phần Hero

export interface HeroData {
    subtitle: string;
    title: string;
    slogan: string;
    description: string;
}

// Cấu trúc dữ liệu của một tiện ích
export interface QuickAccessItem {
    id: string;
    title: string;
    description: string;
    path: string;
    icon: QuickAccessIcon
}

// Cấu trúc dữ liệu giới thiệu doanh nghiệp
export interface CompanyOverviewData {
    title: string;
    description: string;
    bussinessAreas: string[];
}

// Cấu trúc dữ liệu phần điều hướng

export interface HomeCTAData {
    title: string;
    description: string;
    buttonText: string;
    path: string;
}

// Cấu trúc dữ liệu thông báo
export interface AnnouncementData {
    id: string;
    title: string;
    description: string;
    date: string;
    path?: string
}