import { Card, CardContent } from "@/components/ui/card";
import car5Percent from "@assets/generated_images/car-tint-5-percent.png";
import car15Percent from "@assets/generated_images/car-tint-15-percent.png";
import car35Percent from "@assets/generated_images/car-tint-35-percent.png";
import car50Percent from "@assets/generated_images/car-tint-50-percent.png";
import car70Percent from "@assets/generated_images/car-tint-70-percent.png";

export function TintVisualizer() {
  const tintExamples = [
    { percentage: 5, label: "Limo Black", image: car5Percent },
    { percentage: 15, label: "Very Dark", image: car15Percent },
    { percentage: 35, label: "Medium", image: car35Percent },
    { percentage: 50, label: "Light", image: car50Percent },
    { percentage: 70, label: "Very Light", image: car70Percent }
  ];

  return (
    <section className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 tracking-tight">
            Compare Different Tint Levels
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See how various tint percentages look on an actual car
          </p>
        </div>

        {/* Tint Examples Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {tintExamples.map(({ percentage, label, image }) => (
            <Card key={percentage} className="overflow-hidden">
              <CardContent className="p-0">
                <div className="relative h-48 bg-gray-100 overflow-hidden">
                  {/* Car photo with tint already applied */}
                  <img 
                    src={image} 
                    alt={`Car with ${percentage}% tint`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4 text-center space-y-1">
                  <p className="text-2xl font-bold text-primary">{percentage}%</p>
                  <p className="text-sm font-semibold text-foreground">{label}</p>
                  <p className="text-xs text-muted-foreground">{100 - percentage}% Light Blocked</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* VLT Explanation */}
        <Card className="mt-12 max-w-3xl mx-auto bg-primary/5 border-primary/20">
          <CardContent className="p-6">
            <h4 className="font-semibold mb-2 text-foreground text-lg">Understanding VLT (Visible Light Transmission)</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              VLT percentage indicates how much light passes through the tint. A lower percentage means darker tint and less light transmission. 
              For example, 5% VLT (Limo Black) allows only 5% of light through, making it very dark, while 70% VLT allows most light through for a subtle tint.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
