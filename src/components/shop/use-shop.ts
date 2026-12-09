import { useNavigate } from "react-router";
import { getBusiness, type Offering } from "@/lib/site";
import { useCart } from "@/components/cart-provider";

type Option = NonNullable<Offering["options"]>[number];

// Cart actions for an offering: add (opening the cart drawer) or buy now (straight to checkout).
// For an offering sold in sizes, pass the chosen option (default: the first); each size is its own cart line.
export function useShop() {
  const cart = useCart();
  const navigate = useNavigate();
  const line = (o: Offering, chosen?: Option) => {
    const opt = chosen ?? o.options?.[0];
    return {
      id: opt ? `${o.id}~${opt.id}` : o.id,
      name: opt ? `${o.name}, ${opt.label}` : o.name,
      business: getBusiness(o.business)?.name ?? "",
      price: opt?.price ?? o.price ?? 0,
    };
  };
  return {
    ...cart,
    inCart: (o: Offering, opt?: Option) => cart.lines.some((l) => l.id === line(o, opt).id),
    addToCart: (o: Offering, qty = 1, opt?: Option) => cart.add(line(o, opt), { qty }),
    buyNow: (o: Offering, qty = 1, opt?: Option) => {
      if (!cart.lines.some((l) => l.id === line(o, opt).id)) cart.add(line(o, opt), { qty, silent: true });
      navigate("/service-center/checkout");
    },
  };
}
