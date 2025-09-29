import { Shell } from "@/components/Shell";

export default function Placeholder({ title }: { title: string }) {
  return (
    <Shell>
      <div className="w-full h-64 border border-dashed border-neutral-300 flex items-center justify-center text-neutral-500">
        {title}（プレースホルダー）
      </div>
    </Shell>
  );
}
