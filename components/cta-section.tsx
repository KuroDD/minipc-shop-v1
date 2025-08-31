import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function CTASection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-0">
          <CardContent className="p-12 text-center space-y-6">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Ready to Upgrade Your Setup?</h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
              Join thousands of satisfied customers who've made the switch to mini PCs. Get free shipping on orders over
              $500 and a 30-day money-back guarantee.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-lg px-8">
                Shop Now
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 bg-transparent">
                Get Expert Advice
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
