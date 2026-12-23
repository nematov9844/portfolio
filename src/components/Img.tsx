import { imgSize } from "@/lib/content";
/** Sized image with a skeleton behind it: reserves space (no CLS), lazy by default. */
export function Img({ src, alt, className = "", priority = false, sizes }: { src: string; alt: string; className?: string; priority?: boolean; sizes?: string }) {
  const [w, h] = imgSize[src] ?? [1400, 875];
  return <img src={src} alt={alt} width={w} height={h} sizes={sizes} loading={priority ? "eager" : "lazy"} decoding="async" fetchPriority={priority ? "high" : undefined} className={className} />;
}
