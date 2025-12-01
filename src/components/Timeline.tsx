import { Card } from "@/components/ui/card";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

const Timeline = () => {
  const themes = [
    { year: 1988, theme: "Communication" },
    { year: 1989, theme: "Youth" },
    { year: 1990, theme: "Women and AIDS" },
    { year: 1991, theme: "Sharing the Challenge" },
    { year: 1992, theme: "Community Commitment" },
    { year: 1993, theme: "Time to Act" },
    { year: 1994, theme: "AIDS and the Family" },
    { year: 1995, theme: "Shared Rights, Shared Responsibilities" },
    { year: 1996, theme: "One World. One Hope." },
    { year: 1997, theme: "Children Living in a World with AIDS" },
    { year: 1998, theme: "Force for Change: World AIDS Campaign With Young People" },
    { year: 1999, theme: "Listen, Learn, Live: World AIDS Campaign with Children & Young People" },
    { year: 2000, theme: "AIDS: Men Make a Difference" },
    { year: 2001, theme: "I Care. Do You?" },
    { year: 2002, theme: "Stigma and Discrimination" },
    { year: 2003, theme: "Stigma and Discrimination" },
    { year: 2004, theme: "Women, Girls, HIV and AIDS" },
    { year: 2005, theme: "Stop AIDS. Keep the Promise" },
    { year: 2006, theme: "Stop AIDS. Keep the Promise – Accountability" },
    { year: 2007, theme: "Stop AIDS. Keep the Promise – Leadership" },
    { year: 2008, theme: "Stop AIDS. Keep the Promise – Lead – Empower – Deliver" },
    { year: 2009, theme: "Universal Access and Human Rights" },
    { year: 2010, theme: "Universal Access and Human Rights" },
    { year: 2011, theme: "Getting to Zero" },
    { year: 2012, theme: "Together We Will End AIDS" },
    { year: 2013, theme: "Zero Discrimination" },
    { year: 2014, theme: "Close the Gap" },
    { year: 2015, theme: "On the Fast Track to End AIDS" },
    { year: 2016, theme: "Hands up for #HIVprevention" },
    { year: 2017, theme: "My Health, My Right" },
    { year: 2018, theme: "Know your Status" },
    { year: 2019, theme: "Communities Make the Difference" },
    { year: 2020, theme: "Global Solidarity Shared Responsibility" },
    { year: 2021, theme: "End inequalities. End AIDS. End pandemics." },
    { year: 2022, theme: "Equalize" },
    { year: 2023, theme: "Let Communities Lead" },
    { year: 2024, theme: "Take the Rights Path" },
    { year: 2025, theme: "Overcoming disruption, transforming the AIDS response", current: true },
  ];

  return (
    <section id="timeline" className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
            Historical Themes Timeline
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            A journey through World AIDS Day themes from 1988 to 2025
          </p>
        </div>

        <ScrollArea className="w-full whitespace-nowrap rounded-lg border">
          <div className="flex space-x-6 p-8">
            {themes.map((item, index) => (
              <Card
                key={index}
                className={`
                  flex-shrink-0 w-80 h-44 p-6 hover-lift transition-all flex flex-col
                  ${item.current 
                    ? 'bg-gradient-hero border-2 border-primary shadow-xl glow-red' 
                    : 'bg-card border border-border hover:border-primary/50'
                  }
                  animate-slide-in
                `}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className={`text-2xl font-bold mb-3 ${item.current ? 'text-white' : 'text-primary'}`}>
                  {item.year}
                </div>
                <h3 className={`text-lg font-semibold leading-tight whitespace-normal flex-grow ${item.current ? 'text-white' : 'text-foreground'}`}>
                  {item.theme}
                </h3>
                {item.current && (
                  <div className="mt-2 inline-block px-3 py-1 bg-white/20 rounded-full self-start">
                    <span className="text-xs font-semibold text-white">Current Theme</span>
                  </div>
                )}
              </Card>
            ))}
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>

        <div className="mt-8 text-center">
          <p className="text-sm text-muted-foreground">
            Scroll horizontally to explore 38 years of World AIDS Day themes
          </p>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
