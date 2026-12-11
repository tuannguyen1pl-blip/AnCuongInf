// import kiểu dữ liệu BankAccount
import type {BankAccount} from "../types/bank-account"

// Khai báo mảng chưa danh sách tài khoản ngân hàng
export const bankAccounts: BankAccount[] = [
    {
    id: "B001",
    bankName: "ACB",
    bankFullName: "Ngân hàng TMCP Á Châu",
    accountNumber: "268655556666",
    accountHolder: "CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ AN CƯỜNG",
    branch: "Chi nhánh Đông Đô - Phòng giao dịch Thanh Xuân",
    logo: "",
    qrImage: "public/images/qr/README.png",
    isPrimary: true,
    swiftcode: "ASCBVNVX"
    }
    
]