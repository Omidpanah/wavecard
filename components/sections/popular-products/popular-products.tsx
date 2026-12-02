import { Container } from "@/components/layout/container";
import { popularGiftCards } from "@/features/gift-cards";
import { ProductsCarousel } from "./products-carousel";

const titleId = "popular-products-title";

export function PopularProducts() {
  return (
    <section
      id="popular-products"
      aria-labelledby={titleId}
      className="mt-24 lg:mt-32"
    >
      <Container>
        <ProductsCarousel
          products={popularGiftCards}
          titleId={titleId}
          title="محصولات محبوب"
        />
      </Container>
    </section>
  );
}
