import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import heroImage from "@assets/generated_images/Luxury_car_with_tinted_windows_bcf3b725.png";

interface HeroSectionProps {
  onGetStarted: () => void;
}

export function HeroSection({ onGetStarted }: HeroSectionProps) {
  return (
    <section className="relative min-h-[600px] lg:min-h-[700px] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${heroImage})`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/70 to-black/60" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 py-24 lg:py-32 text-center">
        <div className="flex items-center justify-center gap-2 mb-6">
          <Sparkles className="h-6 w-6 text-primary" />
          <span className="text-primary-foreground/90 text-sm font-semibold tracking-wide uppercase">
            Smart Tint Recommendations
          </span>
        </div>
        
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight leading-tight">
          Find Your Perfect
          <br />
          <span className="text-primary">Window Tint</span>
        </h1>
        
        <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
          Get personalized tint recommendations based on your needs, check legal limits by state, and visualize different tint levels before you buy.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            size="lg"
            onClick={onGetStarted}
            data-testid="button-get-started"
            className="bg-primary hover:bg-primary text-primary-foreground border-primary-border text-lg px-8 h-12 gap-2"
          >
            Get Started
            <ArrowRight className="h-5 w-5" />
          </Button>
          
          <Button
            size="lg"
            variant="outline"
            onClick={() => {
              document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" });
            }}
            data-testid="button-learn-more"
            className="backdrop-blur-md bg-white/10 hover:bg-white/20 text-white border-white/30 h-12 px-8 text-lg"
          >
            Learn More
          </Button>
        </div>
      </div>
    </section>
  );
}
