import EmptyState from "@/shared/ui/empty-state/EmptyState";
import { ShoppingBag } from "lucide-react";

export default function ProductEmpty({ onReset }) {
  return (
    <EmptyState
      icon={<ShoppingBag size={54} />}
      title="No products found"
      description="We couldn't find any products matching your filters."
      buttonText="Clear filters"
      onButtonClick={onReset}
    />
  );
}
