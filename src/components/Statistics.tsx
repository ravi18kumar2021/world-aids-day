import { Card } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Users, Activity, Heart, Shield } from "lucide-react";

const Statistics = () => {
  const stats = [
    {
      icon: Users,
      number: "40.8M",
      label: "People Living with HIV",
      description: "Globally in 2024",
      trend: "neutral",
      source: "UNAIDS 2025",
    },
    {
      icon: Shield,
      number: "31.6M",
      label: "Accessing Treatment",
      description: "People on antiretroviral therapy",
      trend: "up",
      source: "UNAIDS 2025",
    },
    {
      icon: Activity,
      number: "1.3M",
      label: "New Infections",
      description: "In 2024",
      trend: "down",
      source: "UNAIDS 2025",
    },
    {
      icon: Heart,
      number: "630K",
      label: "AIDS-Related Deaths",
      description: "In 2024",
      trend: "down",
      source: "UNAIDS 2025",
    },
    {
      icon: TrendingUp,
      number: "77.5%",
      label: "Treatment Coverage",
      description: "Of people living with HIV",
      trend: "up",
      source: "UNAIDS 2025",
    },
    {
      icon: Users,
      number: "91.4M",
      label: "Historical Infections",
      description: "Since start of epidemic",
      trend: "neutral",
      source: "UNAIDS 2025",
    },
  ];

  return (
    <section id="statistics" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
            Global HIV/AIDS Statistics
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Latest data from UNAIDS 2025 reports showing the current state of the global HIV/AIDS epidemic
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {stats.map((stat, index) => (
            <Card
              key={index}
              className="p-6 hover-lift shadow-lg border-2 border-primary/10 hover:border-primary/30 transition-all animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <stat.icon className="w-6 h-6 text-primary" />
                </div>
                {stat.trend === "up" && (
                  <TrendingUp className="w-5 h-5 text-green-500" />
                )}
                {stat.trend === "down" && (
                  <TrendingDown className="w-5 h-5 text-green-500" />
                )}
              </div>
              <div className="mb-2">
                <div className="text-4xl font-bold text-primary mb-1">{stat.number}</div>
                <div className="text-lg font-semibold text-foreground">{stat.label}</div>
              </div>
              <p className="text-sm text-muted-foreground mb-3">{stat.description}</p>
              <div className="text-xs text-muted-foreground font-medium pt-2 border-t border-border">
                Source: {stat.source}
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground">
            Data reflects global estimates from UNAIDS 2025 Global AIDS Update
          </p>
        </div>
      </div>
    </section>
  );
};

export default Statistics;
