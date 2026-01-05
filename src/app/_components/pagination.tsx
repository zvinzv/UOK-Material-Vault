"use client";
import { Input } from "@/components/ui/input";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function PaginationSection({
  numberOfItems = 0,
}: {
  numberOfItems?: number;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();

  // 1. استخراج القيم والتحويل لأرقام
  const limit = Number(searchParams.get("limit")) || 10;
  const currentPage = Number(searchParams.get("page")) || 1;
  const totalPages = Math.ceil(numberOfItems / limit);

  // 2. تصحيح الرابط إذا أدخل المستخدم رقم صفحة أكبر من المتاح
  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      const params = new URLSearchParams(searchParams.toString());
      params.set("page", "1");
      router.replace(`${pathname}?${params.toString()}`);
    }
  }, [currentPage, totalPages, pathname, router, searchParams]);

  // 3. دالة التنقل
  const createPageURL = (pageNumber: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", pageNumber.toString());
    return `${pathname}?${params.toString()}`;
  };

  // إذا كانت البيانات كلها في صفحة واحدة، لا نعرض شريط التنقل
  if (totalPages <= 1) return null;

  const [inputValue, setInputValue] = useState(currentPage.toString());
  useEffect(() => {
    setInputValue(currentPage.toString());
  }, [currentPage]);

  // وظيفة الانتقال (تأكد من الرقم قبل الانتقال)
  const handlePageJump = (val: string) => {
    const num = parseInt(val);
    if (!isNaN(num) && num > 0 && num <= totalPages) {
      router.replace(createPageURL(num));
    } else {
      if (num >= totalPages) {
        setInputValue(totalPages.toString()); // إعادة الرقم القديم إذا كان الإدخال خطأ
      } else {
        setInputValue("1"); // إعادة الرقم القديم إذا كان الإدخال خطأ
      }
    }
  };
  return (
    <div className="flex flex-col items-center gap-4">
      <Pagination>
        <PaginationContent>
          {/* زر السابق */}
          <PaginationItem>
            <PaginationPrevious
              showText={false}
              href={currentPage > 1 ? createPageURL(currentPage - 1) : "#"}
              className={
                currentPage <= 1 ? "pointer-events-none opacity-50" : ""
              }
            />
          </PaginationItem>

          {/* نص الحالة: صفحة X من Y */}
          <PaginationItem className="text-sm text-muted-foreground select-none">
            <Input
              type="text"
              inputMode="numeric"
              value={inputValue}
              onChange={(e) => {
                const newValue = e.target.value.replace(/\D/g, ""); // تنظيف المدخلات من غير الأرقام

                // إذا كان إجمالي الصفحات 9 أو أقل، نريد استبدال الرقم فوراً
                if (totalPages <= 9) {
                  const lastChar = newValue.slice(-1); // نأخذ آخر رقم ضغطه المستخدم
                  if (lastChar && lastChar !== "0") {
                    setInputValue(lastChar);
                    handlePageJump(lastChar); // انتقال فوري بدون انتظار Enter
                  } else if (newValue === "") {
                    setInputValue(""); // السماح بالمسح إذا أراد
                  }
                } else {
                  // السلوك الطبيعي إذا كانت الصفحات كثيرة (مثلاً صفحة 12)
                  setInputValue(
                    +newValue > totalPages
                      ? totalPages.toString()
                      : ["", "0"].includes(newValue)
                      ? "1"
                      : newValue
                  );
                }
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") handlePageJump(inputValue);
              }}
              onBlur={() => handlePageJump(inputValue)} // الانتقال عند الخروج من الـ Input
              className="w-8 h-8 mr-2 text-center p-0 text-foreground"
            />
            {"  "}
            of <span className="text-foreground pl-2">{totalPages}</span>
          </PaginationItem>

          {/* زر التالي */}
          <PaginationItem>
            <PaginationNext
              showText={false}
              href={
                currentPage < totalPages ? createPageURL(currentPage + 1) : "#"
              }
              className={
                currentPage >= totalPages
                  ? "pointer-events-none opacity-50"
                  : ""
              }
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}
