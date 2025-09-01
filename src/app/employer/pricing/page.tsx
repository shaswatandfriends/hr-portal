
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "₹2,000",
    period: "/month",
    description: "For small teams getting started.",
    features: [
      "5 job postings",
      "10 resume views",
      "Basic analytics",
    ],
    cta: "Choose Plan",
    highlight: false,
  },
  {
    name: "Growth",
    price: "₹5,000",
    period: "/month",
    description: "For growing companies that need more.",
    features: [
      "20 job postings",
      "50 resume views",
      "Job alerts to candidates",
      "Priority support",
    ],
    cta: "Choose Plan",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For large organizations with custom needs.",
    features: [
      "Unlimited job postings",
      "Full resume search access",
      "Dedicated account manager",
      "Advanced reporting",
    ],
    cta: "Contact Sales",
    highlight: false,
  },
];

export default function PricingPage() {
  return (
    <div className="flex flex-col items-center p-4 md:p-8">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="text-4xl font-bold tracking-tight font-heading sm:text-5xl">
          Find the perfect plan for your team
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Start with our free plan and upgrade as you grow. No hidden fees, cancel anytime.
        </p>
      </div>

      <div className="grid w-full max-w-5xl grid-cols-1 gap-8 lg:grid-cols-3">
        {plans.map((plan) => (
          <Card
            key={plan.name}
            className={`flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${plan.highlight ? "border-primary ring-2 ring-primary" : ""}`}
          >
            <CardHeader className="pb-4">
              <CardTitle className="text-2xl font-heading">{plan.name}</CardTitle>
              <CardDescription>{plan.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <div className="mb-6">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-muted-foreground">{plan.period}</span>
              </div>
              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center">
                    <Check className="h-5 w-5 text-primary mr-2" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full transition-all duration-300 hover:shadow-lg hover:-translate-y-1" variant={plan.highlight ? "default" : "outline"}>
                {plan.cta}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
