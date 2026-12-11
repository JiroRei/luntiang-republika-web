import Image from "next/image";
import type { Product } from "@/lib/products";
import { cn } from "@/lib/utils";

type Props = {
  product: Product;
  /** Show the category under the name (useful in mixed grids). */
  showCategory?: boolean;
  className?: string;
};

export function ProductTile({ product, showCategory, className }: Props) {
  return (
    <figure className={cn("group", className)}>
      <div className="overflow-hidden rounded-md bg-sprout">
        <Image
          src={product.src}
          alt={product.size ? `${product.name}, ${product.size}` : product.name}
          width={352}
          height={352}
          // Source files are already 352px AVIFs; serve them as-is.
          unoptimized
          loading="lazy"
          className="aspect-square w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <figcaption className="mt-2.5 pr-2">
        <span className="block text-[0.9375rem] font-medium leading-snug text-ink">
          {product.name}
        </span>
        {product.size && (
          <span className="block text-[0.8125rem] leading-snug text-ink/55">{product.size}</span>
        )}
        {showCategory && (
          <span className="block text-[0.8125rem] leading-snug text-river">{product.category}</span>
        )}
      </figcaption>
    </figure>
  );
}
