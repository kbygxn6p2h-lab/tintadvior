import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TINT_LEVELS } from "@/lib/tintData";

export function ComparisonTool() {
  return (
    <section className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 tracking-tight">
            Compare Tint Levels
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See different tint percentages side by side
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TINT_LEVELS.map((level) => (
            <Card
              key={level.percentage}
              className="overflow-hidden hover-elevate transition-all duration-300"
              data-testid={`card-comparison-${level.percentage}`}
            >
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between gap-4 mb-2">
                  <CardTitle className="text-xl">{level.label}</CardTitle>
                  <Badge variant="secondary" className="text-lg font-bold">
                    {level.percentage}%
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{level.description}</p>
              </CardHeader>
              <CardContent className="p-0">
                <div className="relative h-48 bg-gradient-to-b from-sky-400 to-sky-200">
                  <svg
                    viewBox="0 0 300 180"
                    className="w-full h-full"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect x="40" y="30" width="220" height="120" fill="#1a1a1a" rx="6" />
                    
                    <rect x="48" y="38" width="95" height="52" fill="#e0e0e0" rx="3" />
                    <rect
                      x="48"
                      y="38"
                      width="95"
                      height="52"
                      fill="#000000"
                      opacity={1 - level.vlt / 100}
                      rx="3"
                    />
                    
                    <rect x="157" y="38" width="95" height="52" fill="#e0e0e0" rx="3" />
                    <rect
                      x="157"
                      y="38"
                      width="95"
                      height="52"
                      fill="#000000"
                      opacity={1 - level.vlt / 100}
                      rx="3"
                    />
                    
                    <rect x="48" y="98" width="95" height="45" fill="#e0e0e0" rx="3" />
                    <rect
                      x="48"
                      y="98"
                      width="95"
                      height="45"
                      fill="#000000"
                      opacity={1 - level.vlt / 100}
                      rx="3"
                    />
                    
                    <rect x="157" y="98" width="95" height="45" fill="#e0e0e0" rx="3" />
                    <rect
                      x="157"
                      y="98"
                      width="95"
                      height="45"
                      fill="#000000"
                      opacity={1 - level.vlt / 100}
                      rx="3"
                    />
                    
                    <circle cx="60" cy="145" r="8" fill="#2a2a2a" />
                    <circle cx="240" cy="145" r="8" fill="#2a2a2a" />
                  </svg>
                </div>
                <div className="p-4 bg-muted/30 border-t">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Light Transmission</span>
                    <span className="font-semibold">{level.vlt}%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
