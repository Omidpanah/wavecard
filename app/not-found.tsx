import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "صفحه پیدا نشد" };

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="text-2xl font-semibold">صفحه پیدا نشد</h1>
      <Link href="/" className="underline underline-offset-4">
        بازگشت به صفحه اصلی
      </Link>
    </main>
  );
}
