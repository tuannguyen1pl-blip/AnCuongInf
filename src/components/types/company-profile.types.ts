// Kiểu dữ liệu của một dòng thông tin
export interface CompanyField {
    id: string;
    label: string;
    value: string;
}

// Thông tin xuất hóa đơn theo từng ngôn ngữ
export interface InvoiceInformation {
    language: "vi" | "en";
    title: string;
    fields: CompanyField[];
}

// Thông tin văn phòng giao dịch
export interface OfficeInformation {
    name: string;
    address: string;
    phone: string;
    email: string;
    workingHours: string[];
    mapURL?: string;
}

// Thông tin nhận chuyển phát nhanh
export interface DeliveryInformation {
    recipient: string;
    companyName: string;
    phone: string;
    address: string;
    note?: string;
}

// Thông tin một tài liệu doanh nghiệp
export interface CompanyDocument {
    id: string;
    title: string;
    description?: string;
    fileURL: string;
    fileName: string;
    updatedAt?: string;
}

// Tổng hợp toàn bộ thông tin CompanyPage
export interface CompanyProfile {
    invoiceInformation: InvoiceInformation[];
    office: OfficeInformation;
    delivery: DeliveryInformation;
    documents: CompanyDocument[];
}