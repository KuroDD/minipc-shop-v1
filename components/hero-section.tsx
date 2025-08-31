import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star } from "lucide-react"

export default function HeroSection() {
  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5" />
      <div className="container mx-auto px-4 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge variant="secondary" className="w-fit">
                New Generation Mini PCs
              </Badge>
              <h1 className="text-4xl lg:text-6xl font-bold text-balance leading-tight">
                Big Performance,
                <span className="text-primary"> Small Package</span>
              </h1>
              <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
                Discover our collection of powerful mini PCs that deliver desktop performance while saving space and
                energy. Perfect for work, gaming, and everything in between.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="text-lg px-8">
                Explore Our Range
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 bg-transparent">
                Compare Models
              </Button>
            </div>

            <div className="flex items-center space-x-8 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="h-8 w-8 rounded-full bg-primary/20 border-2 border-background" />
                  ))}
                </div>
                <span>2,500+ Happy Customers</span>
              </div>
              <div className="flex items-center space-x-1">
                <Star className="h-4 w-4 fill-primary text-primary" />
                <span className="font-medium">4.8/5</span>
                <span>Average Rating</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square relative">
              <img
                src="/modern-mini-pc-setup-with-multiple-monitors-and-cl.png"
                alt="Mini PC Setup"
                className="rounded-2xl shadow-2xl object-cover w-full h-full"
              />
              <div className="absolute -bottom-6 -right-6 bg-card border rounded-xl p-4 shadow-lg">
                <div className="flex items-center space-x-2">
                  <div className="h-3 w-3 bg-primary rounded-full animate-pulse" />
                  <span className="text-sm font-medium">Live Performance</span>
                </div>
                <div className="text-2xl font-bold text-primary mt-1">99.9%</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
