import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sun, Thermometer, EyeOff, Shield } from "lucide-react";
import { TINT_BENEFITS } from "@/lib/tintData";

const iconMap = {
  sun: Sun,
  thermometer: Thermometer,
  "eye-off": EyeOff,
  shield: Shield,
};

export function BenefitsSection() {
  return (
    <section className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 tracking-tight">
            Why Tint Your Windows?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover the benefits of professional window tinting
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TINT_BENEFITS.map((benefit, index) => {
            const Icon = iconMap[benefit.icon as keyof typeof iconMap];
            return (
              <Card key={index} className="hover-elevate transition-all duration-300" data-testid={`card-benefit-${index}`}>
                <CardHeader className="pb-4">
                  <div className="bg-primary/10 w-12 h-12 rounded-md flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {benefit.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
