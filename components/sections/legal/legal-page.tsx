import { Container } from "@/components/layout/container";

/** Shared layout for legal pages until their final text is written. */
export function LegalPage({ title }: { title: string }) {
  return (
    <main className="flex-1 pt-36 pb-24 lg:pt-44">
      <Container className="max-w-3xl">
        <h1 className="text-3xl font-bold sm:text-4xl">{title}</h1>
        <p className="mt-6 leading-8 text-white/60">
          متن کامل این صفحه به‌زودی منتشر می‌شود.
        </p>
      </Container>
    </main>
  );
}
