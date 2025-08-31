import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card"
import { Cpu, Zap, Wifi } from "lucide-react"

export default function BenefitsSection() {
  const benefits = [
    {
      icon: <Cpu className="h-8 w-8 text-primary" />,
      title: "Powerful Performance",
      description: "Desktop-class performance in a compact form factor",
    },
    {
      icon: <Zap className="h-8 w-8 text-primary" />,
      title: "Energy Efficient",
      description: "Up to 80% less power consumption than traditional PCs",
    },
    {
      icon: <Wifi className="h-8 w-8 text-primary" />,
      title: "Versatile Connectivity",
      description: "Multiple ports and wireless options for all your needs",
    },
  ]

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-balance">Why Choose Mini PCs?</h2>
          <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
            Experience the future of computing with our space-saving, energy-efficient mini PCs that don't compromise on
            performance.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <Card key={index} className="text-center p-8 border-0 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="space-y-4">
                <div className="flex justify-center">{benefit.icon}</div>
                <CardTitle className="text-xl">{benefit.title}</CardTitle>
                <CardDescription className="text-base leading-relaxed">{benefit.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
