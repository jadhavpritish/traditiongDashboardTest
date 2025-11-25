import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { redirectToCheckout } from "@/lib/stripe";

interface PricingTier {
  id: string;
  name: string;
  price: number;
  interval: string;
  description: string;
  features: string[];
  popular?: boolean;
  stripePriceId: string;
}

const pricingTiers: PricingTier[] = [
  {
    id: "basic",
    name: "Basic",
    price: 9,
    interval: "month",
    description: "Perfect for getting started",
    stripePriceId: "price_basic_monthly",
    features: [
      "Up to 10 watchlist items",
      "Real-time market data",
      "Basic portfolio tracking",
      "Email support",
      "Mobile app access"
    ]
  },
  {
    id: "pro",
    name: "Pro",
    price: 29,
    interval: "month",
    description: "For serious traders",
    stripePriceId: "price_pro_monthly",
    popular: true,
    features: [
      "Unlimited watchlist items",
      "Advanced charting tools",
      "Portfolio analytics",
      "Priority support",
      "API access",
      "Custom alerts",
      "Export reports"
    ]
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: 99,
    interval: "month",
    description: "For professional teams",
    stripePriceId: "price_enterprise_monthly",
    features: [
      "Everything in Pro",
      "Team collaboration",
      "Dedicated account manager",
      "Custom integrations",
      "Advanced security",
      "SLA guarantee",
      "White-label options"
    ]
  }
];

interface PricingCardsProps {
  onSubscribe?: (priceId: string) => void;
}

export default function PricingCards({ onSubscribe }: PricingCardsProps) {
  const handleSubscribe = async (priceId: string) => {
    if (onSubscribe) {
      onSubscribe(priceId);
    } else {
      // Default behavior: redirect to Stripe checkout
      await redirectToCheckout(priceId);
    }
  };

  return (
    <div className="bg-gradient-to-br from-slate-950 to-slate-900 min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">
            Choose Your Plan
          </h1>
          <p className="text-slate-400 text-lg">
            Select the perfect plan for your trading needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pricingTiers.map((tier) => (
            <Card
              key={tier.id}
              className={`bg-slate-900 border-slate-700/50 shadow-xl relative ${
                tier.popular ? "ring-2 ring-blue-500" : ""
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <Badge className="bg-blue-600 hover:bg-blue-700 text-white">
                    Most Popular
                  </Badge>
                </div>
              )}

              <CardHeader>
                <CardTitle className="text-2xl text-white">
                  {tier.name}
                </CardTitle>
                <CardDescription className="text-slate-400">
                  {tier.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-bold text-white">
                    ${tier.price}
                  </span>
                  <span className="text-slate-400">/{tier.interval}</span>
                </div>

                <ul className="space-y-3">
                  {tier.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-300">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter>
                <Button
                  className={`w-full ${
                    tier.popular
                      ? "bg-blue-600 hover:bg-blue-700"
                      : "bg-slate-800 hover:bg-slate-700 border border-slate-600"
                  }`}
                  onClick={() => handleSubscribe(tier.stripePriceId)}
                >
                  Get Started
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
