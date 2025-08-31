import SiteLayout from "@/components/site-layout"
import HeroSection from "@/components/hero-section"
import FeaturedProductsSection from "@/components/featured-products-section"
import BenefitsSection from "@/components/benefits-section"
import TestimonialsSection from "@/components/testimonials-section"
import CTASection from "@/components/cta-section"

export default function MiniPCShop() {
  const featuredProducts = [
    {
      id: 1,
      name: "CompactPro X1",
      price: "$599",
      originalPrice: "$699",
      image: "/compact-mini-pc-with-modern-design.png",
      specs: ["Intel i5-12400", "16GB RAM", "512GB SSD"],
      rating: 4.8,
      reviews: 124,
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
    },
  ]

  return (
    <SiteLayout>
      <HeroSection />
      <FeaturedProductsSection products={featuredProducts} />
      <BenefitsSection />
      <TestimonialsSection />
      <CTASection />
    </SiteLayout>
  )
}
