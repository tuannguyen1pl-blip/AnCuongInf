// import thư viện thông báo
// import {toast} from "sonner"
// import kiểu dữ liệu tài khoản ngân hang
import type {BankAccount} from "../types/bank-account"

// Khai báo Props của BankAccountCard
interface BankAccountCardProps {
    account: BankAccount;
}

// Khai báo Component và nhận account từ Props
function BankAccountCard(
    {account}: BankAccountCardProps
) {
    // Chuyển thông tin tài khoản thành mảng
    // để sử dụng map() khi render giao diện

    const fileds = [
        {
        id: "bank-name",
        label: "Ngân hàng",
        value: account.bankName,
        },
        {
        id: "account-holder",
        label: "Chủ tài khoản",
        value: account.accountHolder,
        },
        {
            id: "account-number",
            label: "Số tài khoản",
            value: account.accountHolder,
        },
        {
            id: "branch",
            label: "Chi nhánh",
            value: account.branch || "",
        }
    ].filter((field) => field.value.trim() !== "");

    // Hàm nhận một chuỗi bất kỳ để sao chép
    // const handleCopy = async (value: string) => {
    //     try {
    //         // Ghi chuỗi vào Clipboard của thiết bị.
    //         await navigator.clipboard.writeText(value);
    //         // Thông báo sao chép thành công
    //         toast.success("Đã sao chép thông tin");
    //     } catch {
    //         // Thông báo sao chép thất bại
    //         toast.error("Không thể sao chép thông tin")
    //     }
    // }


    return (
        <article>
            <div>
                
            </div>
        </article>
    )
}

export default BankAccountCard;