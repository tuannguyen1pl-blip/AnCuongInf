import {
  FileText,
  Eye,
  Download,
} from "lucide-react";

import type { CompanyDocument }
  from "../types/company-profile.types";

interface CompanyDocumentsProps {
  documents: CompanyDocument[];
}

export default function CompanyDocuments({
  documents,
}: CompanyDocumentsProps) {

  // Xử lý khi chưa có tài liệu
  if (documents.length === 0) {
    return (
      <p className="text-[var(--color-text-secondary)]">
        Chưa có tài liệu.
      </p>
    );
  }

  return (
    <div className="space-y-3">

      {/* Duyệt qua danh sách tài liệu */}
      {documents.map((document) => (

        <article
          key={document.id}
          className="
            flex flex-col gap-4
            rounded-xl border
            border-[var(--color-border)]
            bg-[var(--color-bg)]
            p-5
            transition-shadow duration-200
            hover:shadow-sm
            sm:flex-row sm:items-center
          "
        >

          {/* Icon PDF và nội dung */}
          <div className="flex min-w-0 flex-1 items-start gap-4">

            {/* Icon PDF */}
            <div
              className="
                flex h-12 w-12 shrink-0
                items-center justify-center
                rounded-lg
                bg-[var(--color-primary-light)]
              "
            >
              <FileText
                size={26}
                className="text-[var(--color-primary)]"
              />
            </div>

            {/* Thông tin tài liệu */}
            <div>

              <h3 className="font-semibold">
                {document.title}
              </h3>

              {document.description && (
                <p
                  className="
                    mt-1 text-sm
                    text-[var(--color-text-secondary)]
                  "
                >
                  {document.description}
                </p>
              )}

              <p
                className="
                  mt-2 text-xs
                  text-[var(--color-text-secondary)]
                "
              >
                PDF

                {document.updatedAt &&
                  ` · Cập nhật: ${document.updatedAt}`}
              </p>

            </div>
          </div>

          {/* Nhóm nút chức năng */}
          {document.fileURL ? (

            <div className="flex shrink-0 flex-wrap gap-2">

              {/* Mở PDF trong tab mới */}
              <a
                href={document.fileURL}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex items-center gap-2
                  rounded-lg border
                  border-[var(--color-border)]
                  px-3 py-2 text-sm
                  text-[var(--color-secondary)]
                  hover:bg-[var(--color-bg-secondary)]
                "
              >
                <Eye size={16} />
                Xem
              </a>

              {/* Tải file PDF về máy */}
              <a
                href={document.fileURL}
                download={document.fileName}
                className="
                  inline-flex items-center gap-2
                  rounded-lg
                  bg-[var(--color-button)]
                  px-3 py-2 text-sm text-white
                  transition-colors
                  hover:bg-[var(--color-button-hover)]
                "
              >
                <Download size={16} />
                Tải xuống
              </a>

            </div>

          ) : (

            // Chưa có file PDF thực tế
            <span
              className="
                text-sm
                text-[var(--color-text-secondary)]
              "
            >
              Đang cập nhật
            </span>

          )}

        </article>

      ))}

    </div>
  );
}