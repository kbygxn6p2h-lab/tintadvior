import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { AlertCircle, CheckCircle2, XCircle, RotateCcw, Share2, Lock, Thermometer, Sun, Sparkles } from "lucide-react";
import type { TintRecommendation, WindowRecommendation } from "@shared/schema";

interface RecommendationResultsProps {
  recommendation: TintRecommendation;
  selectedState: string | null;
  onReset: () => void;
}

export function RecommendationResults({ recommendation, selectedState, onReset }: RecommendationResultsProps) {
  const getStatusIcon = (status: WindowRecommendation["legalStatus"]) => {
    switch (status) {
      case "legal":
        return <CheckCircle2 className="h-5 w-5 text-green-600" />;
      case "warning":
        return <AlertCircle className="h-5 w-5 text-amber-600" />;
      case "illegal":
        return <XCircle className="h-5 w-5 text-red-600" />;
    }
  };

  const getStatusBadge = (status: WindowRecommendation["legalStatus"]) => {
    const variants = {
      legal: "default" as const,
      warning: "secondary" as const,
      illegal: "destructive" as const,
    };

    const labels = {
      legal: "Legal",
      warning: "Check Local Regs",
      illegal: "May Not Be Legal",
    };

    return (
      <Badge variant={variants[status]} className="gap-1.5">
        {getStatusIcon(status)}
        {labels[status]}
      </Badge>
    );
  };

  const getWindowLabel = (windowType: WindowRecommendation["windowType"]) => {
    const labels = {
      "front-side": "Front Side Windows",
      "rear-side": "Rear Side Windows",
      "rear": "Rear Window",
      "windshield": "Windshield",
    };
    return labels[windowType];
  };

  return (
    <section className="py-16 lg:py-24 bg-muted/30">
      <div className="max-w-5xl mx-auto px-4 space-y-8">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Your Tint Recommendations</h2>
          <p className="text-lg text-muted-foreground">
            Personalized recommendations for each window type
          </p>
        </div>

        {/* Window Recommendations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {recommendation.recommendations.map((windowRec) => (
            <Card key={windowRec.windowType} className="shadow-lg">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between mb-2">
                  <CardTitle className="text-xl">
                    {getWindowLabel(windowRec.windowType)}
                  </CardTitle>
                  {getStatusBadge(windowRec.legalStatus)}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="flex items-baseline justify-center gap-2 mb-2">
                    <span className="text-5xl font-bold text-primary tracking-tight">
                      {windowRec.percentage}%
                    </span>
                    <span className="text-lg text-muted-foreground">VLT</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {windowRec.description}
                  </p>
                </div>

                {/* Tint Visualization */}
                <div className="relative h-32 bg-gradient-to-b from-sky-400 to-sky-200 rounded-md overflow-hidden">
                  <svg
                    viewBox="0 0 200 120"
                    className="w-full h-full"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect x="25" y="20" width="150" height="80" fill="#1a1a1a" rx="4" />
                    <rect x="30" y="25" width="65" height="35" fill="#e0e0e0" rx="2" />
                    <rect
                      x="30"
                      y="25"
                      width="65"
                      height="35"
                      fill="#000000"
                      opacity={1 - windowRec.vlt / 100}
                      rx="2"
                    />
                    <rect x="105" y="25" width="65" height="35" fill="#e0e0e0" rx="2" />
                    <rect
                      x="105"
                      y="25"
                      width="65"
                      height="35"
                      fill="#000000"
                      opacity={1 - windowRec.vlt / 100}
                      rx="2"
                    />
                    <rect x="30" y="65" width="65" height="30" fill="#e0e0e0" rx="2" />
                    <rect
                      x="30"
                      y="65"
                      width="65"
                      height="30"
                      fill="#000000"
                      opacity={1 - windowRec.vlt / 100}
                      rx="2"
                    />
                    <rect x="105" y="65" width="65" height="30" fill="#e0e0e0" rx="2" />
                    <rect
                      x="105"
                      y="65"
                      width="65"
                      height="30"
                      fill="#000000"
                      opacity={1 - windowRec.vlt / 100}
                      rx="2"
                    />
                    <circle cx="40" cy="95" r="5" fill="#2a2a2a" />
                    <circle cx="160" cy="95" r="5" fill="#2a2a2a" />
                  </svg>
                </div>

                {windowRec.legalLimit !== null && (
                  <div className="p-3 bg-muted/50 rounded-md">
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <span className="font-medium text-foreground">Legal limit:</span>{" "}
                      {windowRec.legalLimit}% VLT
                      {windowRec.percentage <= windowRec.legalLimit ? (
                        <span className="text-green-600 font-medium flex items-center gap-1">
                          <CheckCircle2 className="h-3 w-3" /> Within limits
                        </span>
                      ) : (
                        <span className="text-amber-600 font-medium flex items-center gap-1">
                          <AlertCircle className="h-3 w-3" /> {windowRec.percentage - windowRec.legalLimit}% darker
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Overall Reasoning */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-xl">Why These Recommendations?</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { label: "Privacy", value: recommendation.reasoning?.privacy ?? 0, icon: Lock },
                { label: "Heat Protection", value: recommendation.reasoning?.heat ?? 0, icon: Thermometer },
                { label: "UV Protection", value: recommendation.reasoning?.uv ?? 0, icon: Sun },
                { label: "Glare Reduction", value: recommendation.reasoning?.glare ?? 0, icon: Sparkles },
              ].map((factor) => {
                const Icon = factor.icon;
                return (
                  <div key={factor.label} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium flex items-center gap-1.5">
                        <Icon className="h-4 w-4" />
                        {factor.label}
                      </span>
                      <span className="text-muted-foreground">{factor.value}%</span>
                    </div>
                    <Progress value={factor.value} className="h-2" />
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Booking Recommendation - Only for Florida residents */}
        {selectedState === "FL" && (
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-6">
              <h3 className="font-semibold text-lg mb-3 text-foreground">Ready to Get Your Tint?</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Book a professional window tinting appointment to get the perfect tint for your vehicle.
              </p>
              <Button
                asChild
                className="w-full"
                data-testid="button-book-appointment"
              >
                <a 
                  href="http://palmbeachtintzz.booksy.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  Book Your Appointment
                </a>
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Button
            variant="outline"
            onClick={onReset}
            data-testid="button-reset"
            className="gap-2 flex-1"
          >
            <RotateCcw className="h-4 w-4" />
            Start Over
          </Button>
          <Button
            onClick={() => {
              if (navigator.share) {
                navigator.share({
                  title: "My Tint Recommendations",
                  text: `Check out my personalized tint recommendations from TintFinder!`,
                });
              }
            }}
            data-testid="button-share"
            className="gap-2 flex-1"
          >
            <Share2 className="h-4 w-4" />
            Share Results
          </Button>
        </div>
      </div>
    </section>
  );
}
