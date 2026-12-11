import {Link} from "react-router"
import {CreditCard, ArrowRight} from "lucide-react";

import type {HomeCTAData} from "../types/home.type"

// Khai báo props
interface PaymentPreviewSectionProps {
    data: HomeCTAData;
}

export default function PaymentPreviewSection(
    {data}: PaymentPreviewSectionProps
) {
    return(
        <section className="pb-14 md:pb-20 bg-[var(--color-bg-secondary)]" >
            <div className="site-container">
                {/* Khung chứa nội dung thanh toán  */}
                <div className="
                flex flex-col gap-6 rounded-2xl border p-6 lg:flex-row
                lg:items-center lg:justify-between lg:p-8
                ">
                    {/* Nội dung bên trái  */}
                    <div className="flex items-start gap-4">
                        {/* icon tahnh toán  */}
                        <div className="
                        flex h-14 w-14 shrink-0 items-center justify-center
                        rounded-xl
                        ">
                            <CreditCard size ={28} />
                        </div>
                        <div className="space-y-2">
                            <h2 className="text-xl font-bold">
                                {data.title}
                            </h2>
                            <p className="text-sm leading-relaxed">
                                {data.description}
                            </p>
                        </div>
                    </div>

                    {/* Nút chuyển đến PaymentPage */}
                    <Link
                    to={data.path}
                    className="inline-flex shrink-0 items-center justify-center
                    gap-2 rounded-lg px-5 py-3 font-semibold transition-colors">

                        {data.buttonText}
                        <ArrowRight size={18} />  
                    </Link>
                </div>
            </div>
        </section>
    )
}