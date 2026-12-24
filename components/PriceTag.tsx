/**
 * Shows the current price, and if `compareAtPrice` is set and higher than
 * `price`, a smaller crossed-out original price before it (a discount).
 * `className` styles the current price; the crossed-out price is always muted.
 */
export default function PriceTag({
  price,
  compareAtPrice,
  currency,
  className = "",
}: {
  price: number | null;
  compareAtPrice?: number | null;
  currency: string;
  className?: string;
}) {
  if (price == null) return null;
  const showCompare = compareAtPrice != null && compareAtPrice > price;
  const fmt = (n: number) => `${currency}\u00A0${Number(n).toLocaleString()}`;

  return (
    <span className="inline-flex flex-wrap items-baseline gap-x-2">
      {showCompare && (
        <span className="text-[0.75em] tabular-nums text-content-secondary line-through opacity-60">
          {fmt(compareAtPrice as number)}
        </span>
      )}
      <span className={`tabular-nums ${className}`}>{fmt(price)}</span>
    </span>
  );
}
