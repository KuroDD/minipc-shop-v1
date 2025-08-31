import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star } from "lucide-react"

interface ProductCardProps {
  product: {
    id: number
    name: string
    price: string
    originalPrice: string
    image: string
    specs: string[]
    rating: number
    reviews: number
    category?: string
  }
  showCategory?: boolean
}

export default function ProductCard({ product, showCategory = false }: ProductCardProps) {
  return (
    <Card className="group hover:shadow-lg transition-all duration-300 border-0 shadow-sm">
      <CardHeader className="p-0">
        <div className="aspect-[4/3] relative overflow-hidden rounded-t-lg">
          <img
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
          />
          <Badge className="absolute top-4 left-4 bg-destructive">
            Save ${Number.parseInt(product.originalPrice.slice(1)) - Number.parseInt(product.price.slice(1))}
          </Badge>
          {showCategory && product.category && (
            <Badge variant="secondary" className="absolute top-4 right-4">
              {product.category}
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="p-6 space-y-4">
        <div className="space-y-2">
          <CardTitle className="text-xl">{product.name}</CardTitle>
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-primary">{product.price}</span>
            <span className="text-lg text-muted-foreground line-through">{product.originalPrice}</span>
          </div>
        </div>

        <div className="space-y-2">
          {product.specs.map((spec, index) => (
            <div key={index} className="text-sm text-muted-foreground">
              • {spec}
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1">
            <Star className="h-4 w-4 fill-primary text-primary" />
            <span className="font-medium">{product.rating}</span>
            <span className="text-sm text-muted-foreground">({product.reviews})</span>
          </div>
          <Button size="sm">Add to Cart</Button>
        </div>
      </CardContent>
    </Card>
  )
}
