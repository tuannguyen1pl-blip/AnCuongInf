// Định nghĩa cấu trúc dữ liệu của một tài khoản ngân hàng

export interface BankAccount {
    id: string;
    bankName: string;
    bankFullName?: string;
    accountNumber: string;
    accountHolder: string;
    branch?: string;
    logo?: string;
    qrImage: string;
    isPrimary: boolean;
    swiftcode: string;
}