import { useState, useRef } from "react";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { HeroSection } from "@/components/hero-section";
import { HowItWorks } from "@/components/how-it-works";
import { BenefitsSection } from "@/components/benefits-section";
import { Questionnaire } from "@/components/questionnaire";
import { TintVisualizer } from "@/components/tint-visualizer";
import { ComparisonTool } from "@/components/comparison-tool";
import { LegalInfoSection } from "@/components/legal-info-section";
import { RecommendationResults } from "@/components/recommendation-results";
import { Footer } from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import type { QuestionnaireResponse, TintRecommendation } from "@shared/schema";

export default function Home() {
  const [showQuestionnaire, setShowQuestionnaire] = useState(false);
  const [recommendation, setRecommendation] = useState<TintRecommendation | null>(null);
  const [selectedState, setSelectedState] = useState<string | null>(null);
  const questionnaireRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const recommendationMutation = useMutation({
    mutationFn: async (data: QuestionnaireResponse) => {
      const response = await apiRequest("POST", "/api/recommend", data);
      return await response.json() as TintRecommendation;
    },
    onSuccess: (result) => {
      setRecommendation(result);
      setShowQuestionnaire(false);
      
      setTimeout(() => {
        document.getElementById("results")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to generate recommendation. Please try again.",
        variant: "destructive",
      });
      console.error("Error getting recommendation:", error);
    },
  });

  const handleGetStarted = () => {
    setShowQuestionnaire(true);
    setTimeout(() => {
      questionnaireRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  const handleQuestionnaireComplete = (data: QuestionnaireResponse) => {
    setSelectedState(data.state);
    recommendationMutation.mutate(data);
  };

  const handleReset = () => {
    setRecommendation(null);
    setSelectedState(null);
    setShowQuestionnaire(false);
    recommendationMutation.reset();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-foreground tracking-tight">
            Tint<span className="text-primary">Finder</span>
          </h1>
          
          <nav className="hidden md:flex items-center gap-6">
            <a href="#how-it-works" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors" data-testid="link-how-it-works">
              How It Works
            </a>
            <a href="#benefits" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors" data-testid="link-benefits">
              Benefits
            </a>
            <a href="#legal" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors" data-testid="link-legal">
              Legal Info
            </a>
          </nav>
          
          <div className="flex items-center gap-2">
            <ThemeToggle />
            {!showQuestionnaire && !recommendation && (
              <Button
                onClick={handleGetStarted}
                data-testid="button-header-start"
                className="hidden md:inline-flex"
              >
                Get Started
              </Button>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1">
        {!showQuestionnaire && !recommendation && (
          <>
            <HeroSection onGetStarted={handleGetStarted} />
            <HowItWorks />
            <div id="benefits">
              <BenefitsSection />
            </div>
            <TintVisualizer />
            <div id="legal">
              <LegalInfoSection />
            </div>
          </>
        )}

        {showQuestionnaire && !recommendation && (
          <div ref={questionnaireRef}>
            {recommendationMutation.isPending ? (
              <section className="py-16 lg:py-24 bg-muted/30">
                <div className="max-w-3xl mx-auto px-4">
                  <Card className="shadow-lg">
                    <CardContent className="p-12 text-center space-y-6">
                      <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto" data-testid="loader-recommendation" />
                      <div>
                        <h3 className="text-2xl font-bold mb-2">Calculating Your Recommendation</h3>
                        <p className="text-muted-foreground">
                          Analyzing your preferences and checking legal requirements...
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </section>
            ) : recommendationMutation.isError ? (
              <section className="py-16 lg:py-24 bg-muted/30">
                <div className="max-w-3xl mx-auto px-4">
                  <Card className="shadow-lg border-destructive">
                    <CardContent className="p-12 text-center space-y-6">
                      <AlertCircle className="h-12 w-12 text-destructive mx-auto" data-testid="icon-error" />
                      <div>
                        <h3 className="text-2xl font-bold mb-2">Something Went Wrong</h3>
                        <p className="text-muted-foreground mb-6">
                          We couldn't generate your recommendation. Please try again.
                        </p>
                        <Button onClick={() => recommendationMutation.reset()} data-testid="button-try-again">
                          Try Again
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </section>
            ) : (
              <Questionnaire onComplete={handleQuestionnaireComplete} />
            )}
          </div>
        )}

        {recommendation && (
          <div id="results">
            <RecommendationResults
              recommendation={recommendation}
              selectedState={selectedState}
              onReset={handleReset}
            />
            <div id="legal">
              <LegalInfoSection />
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
