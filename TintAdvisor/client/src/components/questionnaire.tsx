import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { US_STATES } from "@/lib/tintData";
import type { QuestionnaireResponse } from "@shared/schema";

interface QuestionnaireProps {
  onComplete: (data: QuestionnaireResponse) => void;
}

type Step = 1 | 2 | 3 | 4;

export function Questionnaire({ onComplete }: QuestionnaireProps) {
  const [currentStep, setCurrentStep] = useState<Step>(1);
  const [formData, setFormData] = useState<Partial<QuestionnaireResponse>>({
    privacyLevel: 5,
    heatReduction: 5,
    uvProtection: 5,
    glareReduction: 5,
    primaryGoals: [],
    windowTypes: [],
  });

  const totalSteps = 4;
  const progress = (currentStep / totalSteps) * 100;

  const updateField = <K extends keyof QuestionnaireResponse>(
    field: K,
    value: QuestionnaireResponse[K]
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep((prev) => (prev + 1) as Step);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => (prev - 1) as Step);
    }
  };

  const handleSubmit = () => {
    if (
      formData.state &&
      formData.primaryGoals && formData.primaryGoals.length > 0 &&
      formData.windowTypes && formData.windowTypes.length > 0 &&
      formData.privacyLevel &&
      formData.heatReduction &&
      formData.uvProtection &&
      formData.glareReduction
    ) {
      onComplete(formData as QuestionnaireResponse);
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return !!formData.state;
      case 2:
        return (formData.primaryGoals?.length ?? 0) > 0;
      case 3:
        return true;
      case 4:
        return (formData.windowTypes?.length ?? 0) > 0;
      default:
        return false;
    }
  };

  const toggleGoal = (goal: string) => {
    const currentGoals = formData.primaryGoals || [];
    if (currentGoals.includes(goal as any)) {
      updateField("primaryGoals", currentGoals.filter(g => g !== goal) as any);
    } else {
      updateField("primaryGoals", [...currentGoals, goal] as any);
    }
  };

  const toggleAllGoals = () => {
    const allGoals = ["privacy", "heat", "uv", "glare", "appearance"];
    const currentGoals = formData.primaryGoals || [];
    if (currentGoals.length === allGoals.length) {
      updateField("primaryGoals", [] as any);
    } else {
      updateField("primaryGoals", allGoals as any);
    }
  };

  const toggleWindow = (window: string) => {
    const currentWindows = formData.windowTypes || [];
    if (currentWindows.includes(window as any)) {
      updateField("windowTypes", currentWindows.filter(w => w !== window) as any);
    } else {
      updateField("windowTypes", [...currentWindows, window] as any);
    }
  };

  const toggleAllWindows = () => {
    const allWindows = ["front-side", "rear-side", "rear", "windshield"];
    const currentWindows = formData.windowTypes || [];
    if (currentWindows.length === allWindows.length) {
      updateField("windowTypes", [] as any);
    } else {
      updateField("windowTypes", allWindows as any);
    }
  };

  return (
    <section className="py-16 lg:py-24 bg-muted/30">
      <div className="max-w-3xl mx-auto px-4">
        <Card className="shadow-lg">
          <CardHeader className="space-y-4 pb-8">
            <div className="flex items-center justify-between gap-4">
              <CardTitle className="text-2xl font-bold">
                Find Your Perfect Tint
              </CardTitle>
              <span className="text-sm text-muted-foreground whitespace-nowrap">
                Step {currentStep} of {totalSteps}
              </span>
            </div>
            <Progress value={progress} className="h-2" data-testid="progress-questionnaire" />
          </CardHeader>

          <CardContent className="space-y-8 pb-8">
            {currentStep === 1 && (
              <div className="space-y-6 animate-in fade-in-0 slide-in-from-right-4 duration-300">
                <div>
                  <h3 className="text-xl font-semibold mb-2">Where are you located?</h3>
                  <p className="text-sm text-muted-foreground mb-6">
                    We'll check tint laws specific to your state
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="state">Select Your State</Label>
                  <Select
                    value={formData.state}
                    onValueChange={(value) => updateField("state", value)}
                  >
                    <SelectTrigger id="state" data-testid="select-state">
                      <SelectValue placeholder="Choose your state" />
                    </SelectTrigger>
                    <SelectContent>
                      {US_STATES.map((state) => (
                        <SelectItem key={state.code} value={state.code}>
                          {state.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-6 animate-in fade-in-0 slide-in-from-right-4 duration-300">
                <div>
                  <h3 className="text-xl font-semibold mb-2">What are your goals?</h3>
                  <p className="text-sm text-muted-foreground mb-6">
                    Select all the benefits you're looking for
                  </p>
                </div>

                <div className="space-y-3">
                  {/* Select All Option */}
                  <Card
                    className={`cursor-pointer hover-elevate transition-all ${
                      (formData.primaryGoals?.length ?? 0) === 5 ? "border-primary" : ""
                    }`}
                    onClick={toggleAllGoals}
                    data-testid="checkbox-goal-all"
                  >
                    <CardContent className="p-4 flex items-center gap-4">
                      <Checkbox 
                        checked={(formData.primaryGoals?.length ?? 0) === 5}
                        onCheckedChange={toggleAllGoals}
                      />
                      <div className="flex-1">
                        <Label className="text-base font-bold cursor-pointer">
                          Select All
                        </Label>
                        <p className="text-sm text-muted-foreground">Choose all benefits</p>
                      </div>
                    </CardContent>
                  </Card>

                  {[
                    { value: "privacy", label: "Privacy", desc: "Keep your interior hidden" },
                    { value: "heat", label: "Heat Reduction", desc: "Stay cool and comfortable" },
                    { value: "uv", label: "UV Protection", desc: "Protect skin and interior" },
                    { value: "glare", label: "Glare Reduction", desc: "Reduce eye strain" },
                    { value: "appearance", label: "Appearance", desc: "Enhance your car's look" },
                  ].map((option) => (
                    <Card
                      key={option.value}
                      className={`cursor-pointer hover-elevate transition-all ${
                        formData.primaryGoals?.includes(option.value as any) ? "border-primary" : ""
                      }`}
                      onClick={() => toggleGoal(option.value)}
                      data-testid={`checkbox-goal-${option.value}`}
                    >
                      <CardContent className="p-4 flex items-center gap-4">
                        <Checkbox 
                          checked={formData.primaryGoals?.includes(option.value as any) ?? false}
                          onCheckedChange={() => toggleGoal(option.value)}
                        />
                        <div className="flex-1">
                          <Label htmlFor={option.value} className="text-base font-medium cursor-pointer">
                            {option.label}
                          </Label>
                          <p className="text-sm text-muted-foreground">{option.desc}</p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-8 animate-in fade-in-0 slide-in-from-right-4 duration-300">
                <div>
                  <h3 className="text-xl font-semibold mb-2">Fine-tune your preferences</h3>
                  <p className="text-sm text-muted-foreground mb-6">
                    Rate how important each factor is to you
                  </p>
                </div>

                <div className="space-y-8">
                  {[
                    { key: "privacyLevel" as const, label: "Privacy Level", icon: "🔒" },
                    { key: "heatReduction" as const, label: "Heat Reduction", icon: "🌡️" },
                    { key: "uvProtection" as const, label: "UV Protection", icon: "☀️" },
                    { key: "glareReduction" as const, label: "Glare Reduction", icon: "✨" },
                  ].map((pref) => (
                    <div key={pref.key} className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Label className="text-base font-medium flex items-center gap-2">
                          <span>{pref.icon}</span>
                          {pref.label}
                        </Label>
                        <span className="text-sm font-semibold text-primary">
                          {formData[pref.key]}/10
                        </span>
                      </div>
                      <Slider
                        value={[formData[pref.key] || 5]}
                        onValueChange={(value) => updateField(pref.key, value[0])}
                        min={1}
                        max={10}
                        step={1}
                        className="py-4"
                        data-testid={`slider-${pref.key}`}
                      />
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>Low Priority</span>
                        <span>High Priority</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {currentStep === 4 && (
              <div className="space-y-6 animate-in fade-in-0 slide-in-from-right-4 duration-300">
                <div>
                  <h3 className="text-xl font-semibold mb-2">Which windows are you tinting?</h3>
                  <p className="text-sm text-muted-foreground mb-6">
                    Select all the windows you want to tint
                  </p>
                </div>

                <div className="space-y-3">
                  {/* Select All Option */}
                  <Card
                    className={`cursor-pointer hover-elevate transition-all ${
                      (formData.windowTypes?.length ?? 0) === 4 ? "border-primary" : ""
                    }`}
                    onClick={toggleAllWindows}
                    data-testid="checkbox-window-all"
                  >
                    <CardContent className="p-4 flex items-center gap-4">
                      <Checkbox 
                        checked={(formData.windowTypes?.length ?? 0) === 4}
                        onCheckedChange={toggleAllWindows}
                      />
                      <div className="flex-1">
                        <Label className="text-base font-bold cursor-pointer">
                          Select All
                        </Label>
                        <p className="text-sm text-muted-foreground">Tint all windows</p>
                      </div>
                    </CardContent>
                  </Card>

                  {[
                    { value: "front-side", label: "Front Side Windows", desc: "Driver and passenger windows" },
                    { value: "rear-side", label: "Rear Side Windows", desc: "Behind front seats" },
                    { value: "rear", label: "Rear Window", desc: "Back window" },
                    { value: "windshield", label: "Windshield", desc: "Front windshield tint strip" },
                  ].map((option) => (
                    <Card
                      key={option.value}
                      className={`cursor-pointer hover-elevate transition-all ${
                        formData.windowTypes?.includes(option.value as any) ? "border-primary" : ""
                      }`}
                      onClick={() => toggleWindow(option.value)}
                      data-testid={`checkbox-window-${option.value}`}
                    >
                      <CardContent className="p-4 flex items-center gap-4">
                        <Checkbox 
                          checked={formData.windowTypes?.includes(option.value as any) ?? false}
                          onCheckedChange={() => toggleWindow(option.value)}
                        />
                        <div className="flex-1">
                          <Label htmlFor={option.value} className="text-base font-medium cursor-pointer">
                            {option.label}
                          </Label>
                          <p className="text-sm text-muted-foreground">{option.desc}</p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            <div className="flex items-center justify-between gap-4 pt-6 border-t">
              <Button
                variant="outline"
                onClick={handleBack}
                disabled={currentStep === 1}
                data-testid="button-back"
                className="gap-2"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>

              {currentStep < 4 ? (
                <Button
                  onClick={handleNext}
                  disabled={!canProceed()}
                  data-testid="button-next"
                  className="gap-2"
                >
                  Next
                  <ArrowRight className="h-4 w-4" />
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit}
                  disabled={!canProceed()}
                  data-testid="button-submit"
                  className="gap-2"
                >
                  Get Recommendation
                  <CheckCircle2 className="h-4 w-4" />
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
