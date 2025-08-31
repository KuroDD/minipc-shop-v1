"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Filter, ArrowLeft } from "lucide-react"
import SiteLayout from "@/components/site-layout"
import ProductCard from "@/components/product-card"
import LoadMoreButton from "@/components/load-more-button"

export default function ProductsPage() {
  const allProducts = [
    {
      id: 1,
      name: "CompactPro X1",
      price: "$599",
      originalPrice: "$699",
      image: "/compact-mini-pc-with-modern-design.png",
      specs: ["Intel i5-12400", "16GB RAM", "512GB SSD"],
      rating: 4.8,
      reviews: 124,
      category: "Office",
    },
    {
      id: 2,
      name: "MiniMax Elite",
      price: "$899",
      originalPrice: "$999",
      image: "/sleek-black-mini-pc-with-rgb-lighting.png",
      specs: ["AMD Ryzen 7", "32GB RAM", "1TB NVMe"],
      rating: 4.9,
      reviews: 89,
      category: "Gaming",
    },
    {
      id: 3,
      name: "TinyTech Pro",
      price: "$449",
      originalPrice: "$549",
      image: "/ultra-compact-white-mini-pc.png",
      specs: ["Intel i3-12100", "8GB RAM", "256GB SSD"],
      rating: 4.6,
      reviews: 156,
      category: "Budget",
    },
    {
      id: 4,
      name: "PowerMini Workstation",
      price: "$1299",
      originalPrice: "$1499",
      image: "/compact-mini-pc-with-modern-design.png",
      specs: ["Intel i7-13700", "64GB RAM", "2TB NVMe"],
      rating: 4.9,
      reviews: 67,
      category: "Professional",
    },
    {
      id: 5,
      name: "UltraCompact Home",
      price: "$349",
      originalPrice: "$399",
      image: "/ultra-compact-white-mini-pc.png",
      specs: ["Intel Celeron N5105", "8GB RAM", "128GB SSD"],
      rating: 4.3,
      reviews: 203,
      category: "Budget",
    },
    {
      id: 6,
      name: "GameMini RGB",
      price: "$1099",
      originalPrice: "$1299",
      image: "/sleek-black-mini-pc-with-rgb-lighting.png",
      specs: ["AMD Ryzen 5 7600X", "32GB RAM", "1TB NVMe", "RTX 4060"],
      rating: 4.8,
      reviews: 145,
      category: "Gaming",
    },
    {
      id: 7,
      name: "StealthPC Silent",
      price: "$799",
      originalPrice: "$899",
      image: "/compact-mini-pc-with-modern-design.png",
      specs: ["Intel i5-13400", "16GB RAM", "512GB SSD"],
      rating: 4.7,
      reviews: 98,
      category: "Office",
    },
    {
      id: 8,
      name: "IndustrialMini Rugged",
      price: "$1599",
      originalPrice: "$1799",
      image: "/ultra-compact-white-mini-pc.png",
      specs: ["Intel i7-13700T", "32GB RAM", "1TB SSD", "Fanless"],
      rating: 4.9,
      reviews: 34,
      category: "Industrial",
    },
    {
      id: 9,
      name: "CreatorMini Studio",
      price: "$1399",
      originalPrice: "$1599",
      image: "/sleek-black-mini-pc-with-rgb-lighting.png",
      specs: ["AMD Ryzen 7 7700X", "64GB RAM", "2TB NVMe"],
      rating: 4.8,
      reviews: 76,
      category: "Professional",
    },
    {
      id: 10,
      name: "NanoPC Ultra",
      price: "$749",
      originalPrice: "$849",
      image: "/compact-mini-pc-with-modern-design.png",
      specs: ["Intel i5-13500", "16GB RAM", "1TB SSD"],
      rating: 4.7,
      reviews: 112,
      category: "Office",
    },
    {
      id: 11,
      name: "GamerBox Pro",
      price: "$1199",
      originalPrice: "$1399",
      image: "/sleek-black-mini-pc-with-rgb-lighting.png",
      specs: ["AMD Ryzen 7 7700X", "32GB RAM", "2TB NVMe", "RTX 4070"],
      rating: 4.9,
      reviews: 87,
      category: "Gaming",
    },
    {
      id: 12,
      name: "EcoMini Green",
      price: "$399",
      originalPrice: "$499",
      image: "/ultra-compact-white-mini-pc.png",
      specs: ["Intel N100", "8GB RAM", "256GB SSD"],
      rating: 4.4,
      reviews: 189,
      category: "Budget",
    },
    {
      id: 13,
      name: "WorkStation Max",
      price: "$1799",
      originalPrice: "$1999",
      image: "/compact-mini-pc-with-modern-design.png",
      specs: ["Intel i9-13900", "128GB RAM", "4TB NVMe"],
      rating: 4.9,
      reviews: 45,
      category: "Professional",
    },
    {
      id: 14,
      name: "MiniDesk Essential",
      price: "$299",
      originalPrice: "$349",
      image: "/ultra-compact-white-mini-pc.png",
      specs: ["Intel Celeron N4020", "4GB RAM", "128GB eMMC"],
      rating: 4.1,
      reviews: 267,
      category: "Budget",
    },
    {
      id: 15,
      name: "RGBMini Gamer",
      price: "$999",
      originalPrice: "$1199",
      image: "/sleek-black-mini-pc-with-rgb-lighting.png",
      specs: ["AMD Ryzen 5 7600", "16GB RAM", "1TB NVMe", "RTX 4060"],
      rating: 4.8,
      reviews: 134,
      category: "Gaming",
    },
    {
      id: 16,
      name: "SilentPro Office",
      price: "$649",
      originalPrice: "$749",
      image: "/compact-mini-pc-with-modern-design.png",
      specs: ["Intel i5-12400T", "16GB RAM", "512GB SSD"],
      rating: 4.6,
      reviews: 98,
      category: "Office",
    },
    {
      id: 17,
      name: "RuggedMini Industrial",
      price: "$1899",
      originalPrice: "$2199",
      image: "/ultra-compact-white-mini-pc.png",
      specs: ["Intel i7-13700T", "64GB RAM", "2TB SSD", "IP65 Rated"],
      rating: 4.9,
      reviews: 23,
      category: "Industrial",
    },
    {
      id: 18,
      name: "CreativePro Studio",
      price: "$1599",
      originalPrice: "$1799",
      image: "/sleek-black-mini-pc-with-rgb-lighting.png",
      specs: ["AMD Ryzen 9 7900X", "64GB RAM", "2TB NVMe"],
      rating: 4.8,
      reviews: 67,
      category: "Professional",
    },
    {
      id: 19,
      name: "CompactMax Home",
      price: "$549",
      originalPrice: "$649",
      image: "/compact-mini-pc-with-modern-design.png",
      specs: ["Intel i3-13100", "16GB RAM", "512GB SSD"],
      rating: 4.5,
      reviews: 156,
      category: "Office",
    },
    {
      id: 20,
      name: "UltraGamer Elite",
      price: "$1399",
      originalPrice: "$1599",
      image: "/sleek-black-mini-pc-with-rgb-lighting.png",
      specs: ["AMD Ryzen 7 7800X3D", "32GB RAM", "2TB NVMe", "RTX 4070 Ti"],
      rating: 4.9,
      reviews: 92,
      category: "Gaming",
    },
    {
      id: 21,
      name: "BudgetBox Starter",
      price: "$249",
      originalPrice: "$299",
      image: "/ultra-compact-white-mini-pc.png",
      specs: ["Intel N95", "8GB RAM", "128GB SSD"],
      rating: 4.2,
      reviews: 234,
      category: "Budget",
    },
    {
      id: 22,
      name: "ProWorkstation Ultra",
      price: "$2199",
      originalPrice: "$2499",
      image: "/compact-mini-pc-with-modern-design.png",
      specs: ["Intel i9-13900K", "128GB RAM", "8TB NVMe"],
      rating: 4.9,
      reviews: 34,
      category: "Professional",
    },
    {
      id: 23,
      name: "HomeOffice Plus",
      price: "$499",
      originalPrice: "$599",
      image: "/ultra-compact-white-mini-pc.png",
      specs: ["Intel i3-12100T", "16GB RAM", "256GB SSD"],
      rating: 4.4,
      reviews: 178,
      category: "Office",
    },
    {
      id: 24,
      name: "GameStation RGB",
      price: "$1299",
      originalPrice: "$1499",
      image: "/sleek-black-mini-pc-with-rgb-lighting.png",
      specs: ["AMD Ryzen 7 7700", "32GB RAM", "1TB NVMe", "RTX 4060 Ti"],
      rating: 4.8,
      reviews: 118,
      category: "Gaming",
    },
    {
      id: 25,
      name: "MiniServer Pro",
      price: "$1699",
      originalPrice: "$1899",
      image: "/compact-mini-pc-with-modern-design.png",
      specs: ["Intel Xeon E-2314", "32GB ECC RAM", "4TB SSD"],
      rating: 4.7,
      reviews: 56,
      category: "Industrial",
    },
    {
      id: 26,
      name: "CreatorBox Max",
      price: "$1799",
      originalPrice: "$1999",
      image: "/sleek-black-mini-pc-with-rgb-lighting.png",
      specs: ["AMD Ryzen 9 7950X", "128GB RAM", "4TB NVMe"],
      rating: 4.9,
      reviews: 43,
      category: "Professional",
    },
    {
      id: 27,
      name: "CompactDesk Mini",
      price: "$379",
      originalPrice: "$449",
      image: "/ultra-compact-white-mini-pc.png",
      specs: ["Intel N200", "8GB RAM", "256GB SSD"],
      rating: 4.3,
      reviews: 201,
      category: "Budget",
    },
  ]

  const categories = ["All", "Gaming", "Office", "Professional", "Budget", "Industrial"]

  const [displayedProducts, setDisplayedProducts] = useState(9)
  const [isLoading, setIsLoading] = useState(false)

  const handleLoadMore = () => {
    setIsLoading(true)
    // Simulate loading delay
    setTimeout(() => {
      setDisplayedProducts((prev) => Math.min(prev + 9, allProducts.length))
      setIsLoading(false)
    }, 1000)
  }

  const hasMoreProducts = displayedProducts < allProducts.length

  return (
    <SiteLayout>
      {/* Page Header */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center space-x-4 mb-6">
            <Button asChild variant="ghost" size="sm">
              <a href="/" className="flex items-center space-x-2">
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Home</span>
              </a>
            </Button>
          </div>

          <div className="text-center space-y-4">
            <h1 className="text-3xl lg:text-4xl font-bold text-balance">All Mini PCs</h1>
            <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
              Explore our complete collection of mini PCs designed for every need and budget.
            </p>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-muted-foreground" />
              <span className="font-medium">Filter by category:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={category === "All" ? "default" : "outline"}
                  size="sm"
                  className="text-sm"
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allProducts.slice(0, displayedProducts).map((product) => (
              <ProductCard key={product.id} product={product} showCategory={true} />
            ))}
          </div>

          <LoadMoreButton onClick={handleLoadMore} isLoading={isLoading} hasMore={hasMoreProducts} />
        </div>
      </section>
    </SiteLayout>
  )
}
