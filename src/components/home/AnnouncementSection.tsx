import { Link } from "react-router";

import {
  Megaphone,
  CalendarDays,
  ArrowRight,
} from "lucide-react";

import type {
  AnnouncementData,
} from "../types/home.type";

// Khai báo Props nhận danh sách thông báo
interface AnnouncementSectionProps {
  items: AnnouncementData[];
}

export default function AnnouncementSection({
  items,
}: AnnouncementSectionProps) {

  // Nếu không có thông báo thì không hiển thị Section
  if (items.length === 0) {
    return null;
  }

  return (
    <section className="bg-[var(--color-bg-secondary)] py-14 md:py-20">

      <div className="site-container">

        {/* Tiêu đề */}
        <div className="mb-8 flex items-center gap-3">

          <Megaphone
            size={28}
            className="text-[var(--color-primary)]"
          />

          <h2 className="text-2xl font-bold">
            Thông báo
          </h2>

        </div>

        {/* Danh sách thông báo */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

          {items.map((item) => (
            <article
              key={item.id}
              className="space-y-3 rounded-xl border border-[var(--color-border)] bg-white p-5"
            >

              {/* Ngày đăng thông báo */}
              <div className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)]">
                <CalendarDays size={16} />

                <time dateTime={item.date}>
                  {new Date(
                    item.date + "T00:00:00"
                  ).toLocaleDateString("vi-VN")}
                </time>
              </div>

              {/* Tiêu đề thông báo */}
              <h3 className="font-semibold">
                {item.title}
              </h3>

              {/* Nội dung thông báo */}
              <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
                {item.description}
              </p>

              {/* Chỉ hiển thị khi có đường dẫn */}
              {item.path && (
                <Link
                  to={item.path}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-primary-dark)] hover:underline"
                >
                  Xem chi tiết
                  <ArrowRight size={16} />
                </Link>
              )}

            </article>
          ))}

        </div>
      </div>
    </section>
  );
}