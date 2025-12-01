import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Share2, Heart, TestTube, Twitter, Facebook, Linkedin, Send } from "lucide-react";

const TakeAction = () => {
  const socialPlatforms = [
    {
      name: "Twitter",
      icon: Twitter,
      url: "https://twitter.com/intent/tweet?text=Join%20me%20in%20supporting%20World%20AIDS%20Day%202025%20%23WorldAIDSDay%20%23EndAIDS",
      color: "hover:bg-blue-500",
    },
    {
      name: "Facebook",
      icon: Facebook,
      url: "https://www.facebook.com/sharer/sharer.php?u=https://www.worldaidsday.org",
      color: "hover:bg-blue-600",
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      url: "https://www.linkedin.com/sharing/share-offsite/?url=https://www.worldaidsday.org",
      color: "hover:bg-blue-700",
    },
    {
      name: "Telegram",
      icon: Send,
      url: "https://t.me/share/url?url=https://www.worldaidsday.org&text=Join%20me%20in%20supporting%20World%20AIDS%20Day%202025",
      color: "hover:bg-blue-400",
    }
  ];

  const actions = [
    {
      icon: Heart,
      title: "Donate to Organizations",
      description: "Support organizations working to end AIDS",
      cta: "Make a Donation",
      ctaUrl: "https://www.unaids.org/en/donate",
    },
    {
      icon: TestTube,
      title: "Get Tested",
      description: "Know your status and protect your health",
      cta: "Find Testing Center",
      ctaUrl: "https://www.hiv.gov/locator",
    },
    {
      icon: Share2,
      title: "Spread Awareness",
      description: "Share information and fight stigma",
      cta: "Share on Social Media",
      ctaUrl: "#social",
    },
  ];

  return (
    <section id="take-action" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
            Take Action Today
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Your actions can make a difference in the fight against AIDS
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
          {actions.map((action, index) => (
            <Card
              key={index}
              className="p-8 text-center hover-lift shadow-lg border-primary/10 hover:border-primary/30 transition-all animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-hero rounded-full flex items-center justify-center glow-red">
                <action.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3">{action.title}</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {action.description}
              </p>
              <Button
                size="lg"
                className="w-full bg-primary hover:bg-primary-deep"
                asChild
              >
                <a href={action.ctaUrl} target="_blank" rel="noopener noreferrer">
                  {action.cta}
                </a>
              </Button>
            </Card>
          ))}
        </div>

        <div id="social" className="max-w-4xl mx-auto">
          <Card className="p-8 bg-gradient-subtle">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold mb-3">Share on Social Media</h3>
              <p className="text-muted-foreground">
                Help raise awareness by sharing World AIDS Day 2025 with your network
              </p>
            </div>
            <div className="flex flex-wrap gap-4 justify-center">
              {socialPlatforms.map((platform, index) => (
                <Button
                  key={index}
                  size="lg"
                  variant="outline"
                  className={`group border-primary/20 ${platform.color} hover:text-white transition-all`}
                  asChild
                >
                  <a href={platform.url} target="_blank" rel="noopener noreferrer">
                    <platform.icon className="w-5 h-5 mr-2" />
                    {platform.name}
                  </a>
                </Button>
              ))}
            </div>
            <div className="mt-8 text-center">
              <p className="text-sm text-muted-foreground mb-2">Use these hashtags:</p>
              <div className="flex flex-wrap gap-2 justify-center">
                <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-semibold">
                  #WorldAIDSDay
                </span>
                <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-semibold">
                  #EndAIDS
                </span>
                <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-semibold">
                  #WorldAIDSDay2025
                </span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default TakeAction;
