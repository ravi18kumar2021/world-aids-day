import { Heart, Users, Globe } from "lucide-react";
import { Card } from "@/components/ui/card";

const About = () => {
  const highlights = [
    {
      icon: Heart,
      title: "Support & Solidarity",
      description: "Standing together with people living with HIV and honoring those we've lost",
    },
    {
      icon: Users,
      title: "Community Action",
      description: "Empowering communities to lead the response and drive change",
    },
    {
      icon: Globe,
      title: "Global Movement",
      description: "United worldwide in the fight to end AIDS as a public health threat",
    },
  ];

  return (
    <section id="about" className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
            About World AIDS Day
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            World AIDS Day, observed annually on December 1st since 1988, is a global day of awareness,
            remembrance, and action in the fight against HIV/AIDS. It provides an opportunity for people
            worldwide to unite in support of those living with HIV and to remember those who have died
            from AIDS-related illnesses.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            The 2025 theme, <span className="font-bold text-primary">"Overcoming disruption, transforming
            the AIDS response,"</span> highlights the urgent need to address funding cuts and disruptions
            that threaten progress in HIV prevention and treatment. It calls for sustained political
            leadership, international cooperation, and human-rights-centered approaches to keep the world
            on track to ending AIDS by 2030.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {highlights.map((item, index) => (
            <Card
              key={index}
              className="p-6 text-center hover-lift shadow-lg border-primary/10 animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                <item.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-muted-foreground">{item.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
