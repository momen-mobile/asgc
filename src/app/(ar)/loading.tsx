import { BrandLoader } from "@/components/BrandLoader";

export default function Loading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-white dark:bg-ink-950">
      <BrandLoader label="جارٍ التحميل" className="py-24" />
    </div>
  );
}
