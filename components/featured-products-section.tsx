import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import ProductCard from "./product-card"

interface FeaturedProductsSectionProps {
  products: Array<{
    id: number
    name: string
    price: string
    originalPrice: string
    image: string
    specs: string[]
    rating: number
    reviews: number
  }>
}

export default function FeaturedProductsSection({ products }: FeaturedProductsSectionProps) {
  return (
    <section id="products" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <Badge variant="secondary" className="w-fit mx-auto">
            Featured Products
          </Badge>
          <h2 className="text-3xl lg:text-4xl font-bold text-balance">Our Best-Selling Mini PCs</h2>
          <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
            Carefully selected models that offer the perfect balance of performance, efficiency, and value for different
            use cases.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Button asChild size="lg" variant="outline" className="text-lg px-8 bg-transparent">
            <a href="/products">See More Products</a>
          </Button>
        </div>
      </div>
    </section>
  )
}
