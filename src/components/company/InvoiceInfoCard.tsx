import { ReceiptText } from "lucide-react"

import type { InvoiceInformation } from "../types/company-profile.types"

import CopyButton from "./CopyButton"

// Khai báo props
interface InvoiceInfoCardProps {
    information: InvoiceInformation;
}

export default function InvoiceInfoCard(
    { information }: InvoiceInfoCardProps
) {
    const isEnglish = information.language === "en";

    // Kiểm tra thông tin đã đầy đủ chưa
    const isComplete = information.fields.every(
        (field) => field.value.trim() !== ""
    );

    // Chuyển danh sách thông tin thành văn bản
    // Mỗi thông tin nằm trên dòng
    const copyText = information.fields
        .map((field) => `${field.label}: ${field.value}`)
        .join("\n");


    return (
        <article className="
        flex h-full flex-col rounded-xl border
        border-[var(--color-border)]
        bg-[var(-color-bg)] p-6 shadow-sm
        ">
            {/* Tiêu đề */}
            <div className="mb-4 flex items-center gap-3">
                <ReceiptText
                    size={22}
                    className="shrink-0 text-[var(--color-primary)]"
                />

                <h3 className="text-lg font-semibold">
                    {information.title}
                </h3>
            </div>

            {/* Danh sách thông tin */}
            <dl className="flex-1">
                {information.fields.map((field) => (
                    <div
                        key={field.id}
                        className="
                    flex items-center justify-between gap-4
                    border-b border-[var(--color-border)]
                    py-4
                    "
                    >
                        <div className="min-w-0">
                            {/* Tên trường dữ liệu */}
                            <dt
                                className="
                            mb-1 text-sm
                            text-[var(--color-text-secondary)]"
                            >
                                {field.label}
                            </dt>

                            {/* Giá trị trường dữ liệu */}
                            <dd className="break-words font-medium">
                                {field.value ||
                                    (isEnglish ? "Updateing" : "Đang cập nhật")}
                            </dd>
                        </div>

                        {/* Sao chép từng thông tin */}
                        <CopyButton
                        value={field.value}
                        language={information.language}
                        iconOnly />


                    </div>
                ))}
            </dl>
            {/* Sao chép thông tin  */}
            <div className="mt-6">
                <CopyButton
                    value={isComplete ? copyText : ""}
                    language={information.language}
                    label={
                        isEnglish ? "Copy all" : "Sao chép toàn bộ"
                    }
                />

                {/* Thông báo nếu dữ liệu chưa đầy đủ */}
                {!isComplete && (
                    <p className="mt-2 text-xs text-[var(--color-text-secondary)]">
                        {isEnglish
                        ? "Company infomation is incomplete!"
                        : "Thông tin doanh nghiệp chưa đầy đủ!"
                    }
                    </p>
                )}
            </div>
        </article>

    )
}