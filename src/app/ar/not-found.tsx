import Link from 'next/link';

export default function ArabicNotFound() {
  return (
    <div className="not-found-page flex min-h-[60vh] flex-col items-center justify-center text-center">
      <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
        404
      </p>
      <h1 className="mt-2 text-2xl font-semibold text-foreground">
        الصفحة غير موجودة
      </h1>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">
        الصفحة التي تبحث عنها غير موجودة أو تم نقلها.
      </p>
      <Link
        href="/ar"
        className="mt-6 inline-flex items-center rounded-lg border border-border bg-secondary px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
      >
        العودة إلى الرئيسية
      </Link>
    </div>
  );
}
