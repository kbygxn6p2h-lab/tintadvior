import type { QuestionnaireResponse, TintRecommendation } from "@shared/schema";

const STATE_TINT_LAWS: Record<string, {
  frontSide: number | null;
  rearSide: number | null;
  rear: number | null;
  windshield: number | null;
}> = {
  AL: { frontSide: 32, rearSide: 32, rear: 32, windshield: 70 },
  AK: { frontSide: 70, rearSide: 40, rear: 40, windshield: 70 },
  AZ: { frontSide: 33, rearSide: null, rear: null, windshield: 70 },
  AR: { frontSide: 25, rearSide: 25, rear: 10, windshield: 70 },
  CA: { frontSide: 70, rearSide: null, rear: null, windshield: 70 },
  CO: { frontSide: 27, rearSide: 27, rear: 27, windshield: 70 },
  CT: { frontSide: 35, rearSide: 35, rear: 35, windshield: 70 },
  DE: { frontSide: 70, rearSide: null, rear: null, windshield: 70 },
  FL: { frontSide: 28, rearSide: 15, rear: 15, windshield: 70 },
  GA: { frontSide: 32, rearSide: 32, rear: 32, windshield: 70 },
  HI: { frontSide: 32, rearSide: 35, rear: 35, windshield: null },
  ID: { frontSide: 35, rearSide: 20, rear: 35, windshield: 70 },
  IL: { frontSide: 35, rearSide: 35, rear: 35, windshield: 70 },
  IN: { frontSide: 30, rearSide: 30, rear: 30, windshield: 70 },
  IA: { frontSide: 70, rearSide: null, rear: null, windshield: 70 },
  KS: { frontSide: 35, rearSide: 35, rear: 35, windshield: 70 },
  KY: { frontSide: 35, rearSide: 18, rear: 18, windshield: 70 },
  LA: { frontSide: 40, rearSide: 25, rear: 12, windshield: 70 },
  ME: { frontSide: 35, rearSide: null, rear: null, windshield: 70 },
  MD: { frontSide: 35, rearSide: 35, rear: 35, windshield: 70 },
  MA: { frontSide: 35, rearSide: 35, rear: 35, windshield: 70 },
  MI: { frontSide: 0, rearSide: null, rear: null, windshield: 70 },
  MN: { frontSide: 50, rearSide: 50, rear: 50, windshield: 70 },
  MS: { frontSide: 28, rearSide: 28, rear: 28, windshield: 70 },
  MO: { frontSide: 35, rearSide: null, rear: null, windshield: 70 },
  MT: { frontSide: 24, rearSide: 14, rear: 14, windshield: 70 },
  NE: { frontSide: 35, rearSide: 20, rear: 20, windshield: 70 },
  NV: { frontSide: 35, rearSide: null, rear: null, windshield: 70 },
  NH: { frontSide: 0, rearSide: 35, rear: 35, windshield: 70 },
  NJ: { frontSide: 0, rearSide: null, rear: null, windshield: 70 },
  NM: { frontSide: 20, rearSide: 20, rear: 20, windshield: 70 },
  NY: { frontSide: 70, rearSide: 70, rear: 70, windshield: 70 },
  NC: { frontSide: 35, rearSide: 35, rear: 35, windshield: 70 },
  ND: { frontSide: 50, rearSide: null, rear: null, windshield: 70 },
  OH: { frontSide: 50, rearSide: null, rear: null, windshield: 70 },
  OK: { frontSide: 25, rearSide: 25, rear: 25, windshield: 70 },
  OR: { frontSide: 35, rearSide: 35, rear: 35, windshield: 70 },
  PA: { frontSide: 70, rearSide: 70, rear: 70, windshield: 70 },
  RI: { frontSide: 70, rearSide: 70, rear: 70, windshield: 70 },
  SC: { frontSide: 27, rearSide: 27, rear: 27, windshield: 70 },
  SD: { frontSide: 35, rearSide: 20, rear: 20, windshield: 70 },
  TN: { frontSide: 35, rearSide: 35, rear: 35, windshield: 70 },
  TX: { frontSide: 25, rearSide: null, rear: null, windshield: 70 },
  UT: { frontSide: 43, rearSide: null, rear: null, windshield: 70 },
  VT: { frontSide: 0, rearSide: null, rear: null, windshield: 70 },
  VA: { frontSide: 50, rearSide: 35, rear: 35, windshield: 70 },
  WA: { frontSide: 24, rearSide: 24, rear: 24, windshield: 70 },
  WV: { frontSide: 35, rearSide: 35, rear: 35, windshield: 70 },
  WI: { frontSide: 50, rearSide: 35, rear: 35, windshield: 70 },
  WY: { frontSide: 28, rearSide: 28, rear: 28, windshield: 70 },
};

export function calculateTintRecommendation(
  data: QuestionnaireResponse
): TintRecommendation {
  const {
    state,
    primaryGoals,
    privacyLevel,
    heatReduction,
    uvProtection,
    glareReduction,
    windowTypes,
  } = data;

  const goalWeights = {
    privacy: privacyLevel / 10,
    heat: heatReduction / 10,
    uv: uvProtection / 10,
    glare: glareReduction / 10,
  };

  // Calculate base percentage from primary goals
  let basePercentage = 35;
  const goalPercentages = primaryGoals.map(goal => {
    switch (goal) {
      case "privacy": return 20;
      case "heat": return 25;
      case "uv": return 30;
      case "glare": return 30;
      case "appearance": return 35;
      default: return 35;
    }
  });
  
  // Average the base percentages from selected goals
  if (goalPercentages.length > 0) {
    basePercentage = Math.round(
      goalPercentages.reduce((sum, p) => sum + p, 0) / goalPercentages.length
    );
  }

  const avgWeight = (goalWeights.privacy + goalWeights.heat + goalWeights.uv + goalWeights.glare) / 4;
  
  const adjustment = (avgWeight - 0.5) * 30;
  let recommendedPercentage = Math.round(basePercentage - adjustment);

  recommendedPercentage = Math.max(5, Math.min(70, recommendedPercentage));

  const stateLaws = STATE_TINT_LAWS[state];

  // Calculate recommendations for each window type
  const recommendations = windowTypes.map(windowType => {
    let windowPercentage = recommendedPercentage;
    
    // Windshield must be lighter
    if (windowType === "windshield") {
      windowPercentage = Math.max(70, recommendedPercentage);
    }

    let legalLimit: number | null = null;
    
    if (stateLaws) {
      switch (windowType) {
        case "front-side":
          legalLimit = stateLaws.frontSide;
          break;
        case "rear-side":
          legalLimit = stateLaws.rearSide;
          break;
        case "rear":
          legalLimit = stateLaws.rear;
          break;
        case "windshield":
          legalLimit = stateLaws.windshield;
          break;
      }
    }

    let legalStatus: "legal" | "warning" | "illegal" = "legal";
    
    if (legalLimit !== null) {
      if (legalLimit === 0) {
        if (windowPercentage < 90) {
          legalStatus = "illegal";
        } else if (windowPercentage < 100) {
          legalStatus = "warning";
        }
      } else {
        if (windowPercentage < legalLimit - 5) {
          legalStatus = "illegal";
        } else if (windowPercentage < legalLimit) {
          legalStatus = "warning";
        }
      }
    }

    const description = getDescription(windowPercentage, primaryGoals[0] || "appearance", legalStatus, legalLimit);

    return {
      windowType,
      percentage: windowPercentage,
      vlt: windowPercentage,
      legalStatus,
      legalLimit,
      description,
    };
  });

  const reasoning = {
    privacy: Math.round(goalWeights.privacy * 100),
    heat: Math.round(goalWeights.heat * 100),
    uv: Math.round(goalWeights.uv * 100),
    glare: Math.round(goalWeights.glare * 100),
  };

  return {
    recommendations,
    reasoning,
    primaryGoals,
  };
}

function getDescription(
  percentage: number,
  primaryGoal: "privacy" | "heat" | "uv" | "glare" | "appearance",
  legalStatus: "legal" | "warning" | "illegal",
  legalLimit: number | null
): string {
  const goalDescriptions = {
    privacy: "excellent privacy protection",
    heat: "superior heat rejection",
    uv: "maximum UV protection",
    glare: "optimal glare reduction",
    appearance: "sleek, enhanced appearance",
  };

  const darknessLevel =
    percentage <= 15
      ? "very dark tint"
      : percentage <= 30
      ? "dark tint"
      : percentage <= 45
      ? "medium tint"
      : "light tint";

  let legalNote = "";
  if (legalLimit === 0) {
    legalNote = " Please note: your state does not allow tinting for this window type.";
  } else if (legalStatus === "illegal") {
    legalNote = " Please note this may not be legal in your state for this window type.";
  } else if (legalStatus === "warning") {
    legalNote = " This is close to your state's legal limit - verify before installation.";
  } else {
    legalNote = " This recommendation complies with your state's regulations.";
  }

  return `A ${darknessLevel} providing ${goalDescriptions[primaryGoal]} while maintaining visibility and comfort.${legalNote}`;
}
