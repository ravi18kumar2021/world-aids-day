import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, MapPin, BookOpen, Phone, Globe } from "lucide-react";

const Resources = () => {
  const resources = [
    {
      icon: Globe,
      title: "UNAIDS",
      description: "Joint United Nations Programme on HIV/AIDS",
      url: "https://www.unaids.org",
      type: "Global Organization",
    },
    {
      icon: Globe,
      title: "World Health Organization (WHO)",
      description: "Global health authority on HIV/AIDS",
      url: "https://www.who.int/health-topics/hiv-aids",
      type: "Global Organization",
    },
    {
      icon: Globe,
      title: "CDC - HIV/AIDS",
      description: "Centers for Disease Control and Prevention resources",
      url: "https://www.cdc.gov/hiv/",
      type: "US Organization",
    },
    {
      icon: MapPin,
      title: "HIV Testing Locator",
      description: "Find HIV testing locations near you",
      url: "https://www.hiv.gov/locator",
      type: "Testing Services",
    },
    {
      icon: Phone,
      title: "National HIV Hotline",
      description: "1-800-CDC-INFO (1-800-232-4636)",
      url: "tel:1-800-232-4636",
      type: "Hotline",
    },
    {
      icon: BookOpen,
      title: "HIV.gov",
      description: "Comprehensive HIV information and resources",
      url: "https://www.hiv.gov",
      type: "Education",
    },
  ];

  return (
    <section id="resources" className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
            Resources & Support
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Access testing locations, support organizations, and educational materials
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {resources.map((resource, index) => (
            <Card
              key={index}
              className="p-6 hover-lift shadow-lg border-primary/10 hover:border-primary/30 transition-all animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <resource.icon className="w-6 h-6 text-primary" />
                </div>
                <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-1 rounded">
                  {resource.type}
                </span>
              </div>
              <h3 className="text-xl font-bold mb-2">{resource.title}</h3>
              <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                {resource.description}
              </p>
              <Button
                variant="outline"
                className="w-full group border-primary/20 hover:border-primary hover:bg-primary/5"
                asChild
              >
                <a href={resource.url} target="_blank" rel="noopener noreferrer">
                  <span>Visit Resource</span>
                  <ExternalLink className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
            </Card>
          ))}
        </div>

        <div className="mt-16 max-w-4xl mx-auto">
          <Card className="p-8 bg-primary-light border-primary/20">
            <div className="text-center">
              <h3 className="text-2xl font-bold mb-4">Need Immediate Help?</h3>
              <p className="text-muted-foreground mb-6">
                If you or someone you know needs immediate assistance, please reach out to these resources:
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Button size="lg" className="bg-primary hover:bg-primary-deep" asChild>
                  <a href="tel:1-800-232-4636">
                    <Phone className="w-5 h-5 mr-2" />
                    Call HIV Hotline
                  </a>
                </Button>
                <Button size="lg" variant="outline" className="border-primary hover:bg-primary/5" asChild>
                  <a href="https://www.hiv.gov/locator" target="_blank" rel="noopener noreferrer">
                    <MapPin className="w-5 h-5 mr-2" />
                    Find Testing Center
                  </a>
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Resources;
