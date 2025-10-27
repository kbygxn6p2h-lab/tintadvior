import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, Search } from "lucide-react";
import { US_STATES } from "@/lib/tintData";

const STATE_TINT_LAWS: Record<string, {
  frontSide: number;
  rearSide: number;
  rear: number;
  windshield: string;
}> = {
  AL: { frontSide: 32, rearSide: 32, rear: 32, windshield: "6 inches from top" },
  AK: { frontSide: 70, rearSide: 40, rear: 40, windshield: "5 inches from top" },
  AZ: { frontSide: 33, rearSide: 0, rear: 0, windshield: "Non-reflective above AS-1 line" },
  AR: { frontSide: 25, rearSide: 25, rear: 10, windshield: "5 inches from top" },
  CA: { frontSide: 70, rearSide: 0, rear: 0, windshield: "4-5 inches from top" },
  CO: { frontSide: 27, rearSide: 27, rear: 27, windshield: "4 inches from top" },
  CT: { frontSide: 35, rearSide: 35, rear: 35, windshield: "Non-reflective above AS-1 line" },
  DE: { frontSide: 70, rearSide: 0, rear: 0, windshield: "Non-reflective above AS-1 line" },
  FL: { frontSide: 28, rearSide: 15, rear: 15, windshield: "Non-reflective above AS-1 line" },
  GA: { frontSide: 32, rearSide: 32, rear: 32, windshield: "6 inches from top" },
  HI: { frontSide: 32, rearSide: 35, rear: 35, windshield: "No restrictions" },
  ID: { frontSide: 35, rearSide: 20, rear: 35, windshield: "Non-reflective above AS-1 line" },
  IL: { frontSide: 35, rearSide: 35, rear: 35, windshield: "6 inches from top" },
  IN: { frontSide: 30, rearSide: 30, rear: 30, windshield: "Non-reflective above AS-1 line" },
  IA: { frontSide: 70, rearSide: 0, rear: 0, windshield: "Non-reflective above AS-1 line" },
  KS: { frontSide: 35, rearSide: 35, rear: 35, windshield: "Non-reflective above AS-1 line" },
  KY: { frontSide: 35, rearSide: 18, rear: 18, windshield: "Non-reflective above AS-1 line" },
  LA: { frontSide: 40, rearSide: 25, rear: 12, windshield: "Non-reflective above AS-1 line" },
  ME: { frontSide: 35, rearSide: 0, rear: 0, windshield: "4 inches from top" },
  MD: { frontSide: 35, rearSide: 35, rear: 35, windshield: "5 inches from top" },
  MA: { frontSide: 35, rearSide: 35, rear: 35, windshield: "6 inches from top" },
  MI: { frontSide: 0, rearSide: 0, rear: 0, windshield: "4 inches from top" },
  MN: { frontSide: 50, rearSide: 50, rear: 50, windshield: "Non-reflective above AS-1 line" },
  MS: { frontSide: 28, rearSide: 28, rear: 28, windshield: "Non-reflective above AS-1 line" },
  MO: { frontSide: 35, rearSide: 0, rear: 0, windshield: "Non-reflective above AS-1 line" },
  MT: { frontSide: 24, rearSide: 14, rear: 14, windshield: "Non-reflective above AS-1 line" },
  NE: { frontSide: 35, rearSide: 20, rear: 20, windshield: "5 inches or above AS-1 line" },
  NV: { frontSide: 35, rearSide: 0, rear: 0, windshield: "Non-reflective above AS-1 line" },
  NH: { frontSide: 0, rearSide: 35, rear: 35, windshield: "6 inches from top" },
  NJ: { frontSide: 0, rearSide: 0, rear: 0, windshield: "Non-reflective above AS-1 line" },
  NM: { frontSide: 20, rearSide: 20, rear: 20, windshield: "5 inches or above AS-1 line" },
  NY: { frontSide: 70, rearSide: 70, rear: 70, windshield: "6 inches from top" },
  NC: { frontSide: 35, rearSide: 35, rear: 35, windshield: "Non-reflective above AS-1 line" },
  ND: { frontSide: 50, rearSide: 0, rear: 0, windshield: "Non-reflective above AS-1 line" },
  OH: { frontSide: 50, rearSide: 0, rear: 0, windshield: "5 inches from top" },
  OK: { frontSide: 25, rearSide: 25, rear: 25, windshield: "5 inches or above AS-1 line" },
  OR: { frontSide: 35, rearSide: 35, rear: 35, windshield: "6 inches from top" },
  PA: { frontSide: 70, rearSide: 70, rear: 70, windshield: "Non-reflective above AS-1 line" },
  RI: { frontSide: 70, rearSide: 70, rear: 70, windshield: "Non-reflective above AS-1 line" },
  SC: { frontSide: 27, rearSide: 27, rear: 27, windshield: "Non-reflective above AS-1 line" },
  SD: { frontSide: 35, rearSide: 20, rear: 20, windshield: "Non-reflective above AS-1 line" },
  TN: { frontSide: 35, rearSide: 35, rear: 35, windshield: "Non-reflective above AS-1 line" },
  TX: { frontSide: 25, rearSide: 0, rear: 0, windshield: "5 inches from top" },
  UT: { frontSide: 43, rearSide: 0, rear: 0, windshield: "Non-reflective above AS-1 line" },
  VT: { frontSide: 0, rearSide: 0, rear: 0, windshield: "Non-reflective above AS-1 line" },
  VA: { frontSide: 50, rearSide: 35, rear: 35, windshield: "Non-reflective above AS-1 line" },
  WA: { frontSide: 24, rearSide: 24, rear: 24, windshield: "6 inches from top" },
  WV: { frontSide: 35, rearSide: 35, rear: 35, windshield: "5 inches from top" },
  WI: { frontSide: 50, rearSide: 35, rear: 35, windshield: "Non-reflective above AS-1 line" },
  WY: { frontSide: 28, rearSide: 28, rear: 28, windshield: "5 inches or above AS-1 line" },
};

export function LegalInfoSection() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredStates = US_STATES.filter((state) =>
    state.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section className="py-16 lg:py-24 bg-muted/30">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 tracking-tight">
            State Tint Laws
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Check legal tint limits for your state
          </p>
        </div>

        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
              <div className="space-y-1">
                <p className="font-medium text-sm">Important Notice</p>
                <p className="text-sm text-muted-foreground">
                  Tint laws vary by state and may change. Always verify current regulations with your 
                  local DMV or law enforcement before tinting your windows. This information is for 
                  general guidance only.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Search by State</CardTitle>
            <div className="relative mt-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search for your state..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
                data-testid="input-search-state"
              />
            </div>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              {filteredStates.map((state) => {
                const laws = STATE_TINT_LAWS[state.code] || {
                  frontSide: 0,
                  rearSide: 0,
                  rear: 0,
                  windshield: "Varies",
                };

                return (
                  <AccordionItem key={state.code} value={state.code}>
                    <AccordionTrigger className="hover:no-underline" data-testid={`accordion-${state.code}`}>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{state.name}</span>
                        <Badge variant="secondary" className="text-xs">
                          {state.code}
                        </Badge>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="space-y-4 pt-2">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label className="text-xs text-muted-foreground">Front Side Windows</Label>
                            <p className="text-sm font-semibold mt-1">
                              {laws.frontSide > 0 ? `${laws.frontSide}% VLT` : "Any darkness"}
                            </p>
                          </div>
                          <div>
                            <Label className="text-xs text-muted-foreground">Rear Side Windows</Label>
                            <p className="text-sm font-semibold mt-1">
                              {laws.rearSide > 0 ? `${laws.rearSide}% VLT` : "Any darkness"}
                            </p>
                          </div>
                          <div>
                            <Label className="text-xs text-muted-foreground">Rear Window</Label>
                            <p className="text-sm font-semibold mt-1">
                              {laws.rear > 0 ? `${laws.rear}% VLT` : "Any darkness"}
                            </p>
                          </div>
                          <div>
                            <Label className="text-xs text-muted-foreground">Windshield</Label>
                            <p className="text-sm font-semibold mt-1">{laws.windshield}</p>
                          </div>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          Note: These are general guidelines. Medical exemptions may apply. 
                          Verify with local authorities for the most current regulations.
                        </p>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
