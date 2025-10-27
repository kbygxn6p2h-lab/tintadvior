import { Card, CardContent } from "@/components/ui/card";
import { ClipboardList, Eye, MapPin } from "lucide-react";

const steps = [
  {
    icon: ClipboardList,
    title: "Answer Questions",
    description: "Tell us about your priorities - privacy, heat reduction, UV protection, and more",
  },
  {
    icon: Eye,
    title: "See Recommendations",
    description: "Get personalized tint percentage suggestions with visual previews and comparisons",
  },
  {
    icon: MapPin,
    title: "Check Legality",
    description: "Verify your selection complies with your state's tinting laws and regulations",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 lg:py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 tracking-tight">
            How It Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Three simple steps to find your ideal window tint
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <Card
              key={index}
              className="relative overflow-hidden hover-elevate transition-all duration-300"
              data-testid={`card-step-${index}`}
            >
              <CardContent className="p-8">
                <div className="absolute top-4 right-4 text-6xl font-bold text-muted/10">
                  {index + 1}
                </div>
                
                <div className="bg-primary/10 w-14 h-14 rounded-md flex items-center justify-center mb-6">
                  <step.icon className="h-7 w-7 text-primary" />
                </div>
                
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {step.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
