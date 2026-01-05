"use client";
import { Dialog } from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DialogContent, DialogTrigger } from "@radix-ui/react-dialog";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { useEffect } from "react";

export default function Limit({
  numberOfItems = 6,
}: {
  numberOfItems?: number;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // 1. القيم المسموح بها فقط
  const ALLOWED_LIMITS = ["5", "10", "15"];
  const DEFAULT_LIMIT = "10";

  const rawLimit = searchParams.get("limit");
  const rawPage = searchParams.get("page");

  useEffect(() => {
    // 2. فحص صحة الـ Limit
    const isLimitValid = rawLimit && ALLOWED_LIMITS.includes(rawLimit);

    // 3. فحص صحة الـ Page (يجب أن تكون رقماً وبين 1 وأقصى عدد صفحات)
    const maxPages = Math.ceil(
      numberOfItems / (isLimitValid ? Number(rawLimit) : Number(DEFAULT_LIMIT))
    );
    const pageNum = Number(rawPage);
    const isPageValid =
      rawPage && !isNaN(pageNum) && pageNum > 0 && pageNum <= maxPages;

    // 4. إذا كان هناك أي خطأ في القيم، قم بالتصحيح فوراً
    if (!isLimitValid || !isPageValid) {
      const params = new URLSearchParams(searchParams.toString());

      if (!isLimitValid) params.set("limit", DEFAULT_LIMIT);
      if (!isPageValid) params.set("page", "1");

      router.replace(`${pathname}?${params.toString()}`);
    }
  }, [rawLimit, rawPage, numberOfItems, pathname, router, searchParams]);

  const handleLimitChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("limit", value);
    params.set("page", "1"); // دائماً نرجع لصفحة 1 عند تغيير العدد
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <Select
      value={
        rawLimit && ALLOWED_LIMITS.includes(rawLimit) ? rawLimit : DEFAULT_LIMIT
      }
      onValueChange={handleLimitChange}
    >
      <SelectTrigger className="text-sm w-28 dark:border dark:bg-transparent">
        <SelectValue placeholder="Items per page" />
      </SelectTrigger>
      <SelectContent
        position="popper"
        className="bg-transparent backdrop-blur-2xl z-9999"
        align="end"
        side="bottom"
      >
        <SelectGroup>
          <SelectLabel>Items per page</SelectLabel>
          {ALLOWED_LIMITS.map((lim) => (
            <SelectItem key={lim} value={lim}>
              {lim} items
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
