import { Link } from "react-router";
import { ClipboardPenIcon, ShoppingCartIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatPrice, type Offering } from "@/lib/site";
import { isPurchasable, offeringAction, offeringImage, offeringPath } from "@/lib/shop";
import { ProductImage } from "@/components/shop/product-image";
import { useShop } from "@/components/shop/use-shop";

const actionClass =
  "text-xs font-medium sm:text-sm inline-flex min-h-8 items-center justify-center rounded-md px-2 py-1.5 text-center whitespace-nowrap sm:min-h-10 sm:py-2";
const primaryAction = cn(actionClass, "bg-black text-white hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-white/85");
const iconAction = "size-8 px-0 transition-colors hover:bg-green-400 hover:text-black focus-visible:bg-green-400 focus-visible:text-black sm:size-11";

export function ProductCard({ offering, className }: { offering: Offering; className?: string }) {
  const { buyNow } = useShop();
  const purchasable = isPurchasable(offering);
  const action = offeringAction(offering);
  const isBooking = action.label === "Book appointment";

  return (
    // Taller on phones so the photo keeps its space next to the text; from tablet up the photo is square.
    <article className={cn("flex aspect-[4/5] w-full min-w-0 flex-col rounded-md border border-neutral-200 bg-white p-1.5 dark:bg-card text-neutral-950 sm:aspect-auto sm:p-2", className)}>
      <Link to={offeringPath(offering)} className="block min-h-0 flex-1 rounded-sm sm:aspect-square sm:flex-none focus-visible:outline-2 focus-visible:outline-offset-2" aria-label={offering.name}>
        <ProductImage src={offeringImage(offering)} alt="" zoom={false} className="h-full rounded-sm bg-neutral-100" />
      </Link>

      <div className="px-1 pt-1.5 sm:px-2 sm:pt-2">
        <h3 className="line-clamp-2 text-[13px] leading-snug font-light tracking-tight wrap-break-word sm:line-clamp-none sm:text-lg">
          <Link to={offeringPath(offering)} className="hover:underline hover:underline-offset-4">
            {offering.name}
          </Link>
        </h3>
      </div>

      <div className="mt-1.5 flex items-end justify-between gap-1 border-t border-neutral-200 px-1 pt-1.5 pb-0.5 sm:mt-2 sm:flex-wrap sm:px-2 sm:pt-2 sm:pb-1">
        <div className="min-w-0">
          {offering.price !== null && <p className="text-sm font-light tracking-tight tabular-nums sm:text-xl">{offering.options && offering.options.length > 1 && "From "}{formatPrice(offering.price)}</p>}
          {offering.sample && <p className="text-[10px] text-neutral-600 sm:text-xs">Sample price</p>}
          {offering.status !== "available" && !offering.sample && <p className="text-[10px] text-neutral-600 sm:text-xs">Coming soon</p>}
        </div>
        {purchasable && offering.options ? (
          // Sold in sizes: the size is picked on the product page.
          <Link to={offeringPath(offering)} aria-label={`Choose a size of ${offering.name}`} className={cn(primaryAction, "ml-auto shrink-0", iconAction)}>
            <ShoppingCartIcon aria-hidden="true" className="size-4 sm:size-5" />
          </Link>
        ) : purchasable ? (
          <button
            type="button"
            onClick={() => buyNow(offering)}
            aria-label={`Buy ${offering.name} now`}
            className={cn(primaryAction, "ml-auto shrink-0", iconAction)}
          >
            <ShoppingCartIcon aria-hidden="true" className="size-4 sm:size-5" />
          </button>
        ) : (
          <Link
            to={action.to}
            aria-label={isBooking ? undefined : `Register for ${offering.name}`}
            className={cn(primaryAction, "ml-auto shrink-0", !isBooking && iconAction)}
          >
            {isBooking ? "Book" : <ClipboardPenIcon aria-hidden="true" className="size-4 sm:size-5" />}
          </Link>
        )}
      </div>
    </article>
  );
}
