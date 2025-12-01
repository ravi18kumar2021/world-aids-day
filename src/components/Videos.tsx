import { Card } from "@/components/ui/card";
import { Play } from "lucide-react";

const Videos = () => {
  const videos = [
    {
      title: "World AIDS Day 2025 - UN Chief message | United Nations",
      embedId: "N1UB47YzeP8",
      description: "Video message by António Guterres, Secretary-General of the United Nations, on World AIDS day.",
      organization: "United Nations",
    },
    {
      title: "Message by Dr Hanan Balkhy, Regional Director for the Eastern Mediterranean on #WorldAIDSDay2025",
      embedId: "HflIw2yjT4Y",
      description: "Video message by Dr Hanan Balkhy on World AIDS Day 2025.",
      organization: "WHOEMR",
    },
  ];

  return (
    <section id="videos" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
            Official Videos
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Watch messages from UNAIDS and WHO about World AIDS Day 2025
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {videos.map((video, index) => (
            <Card
              key={index}
              className="overflow-hidden hover-lift shadow-lg animate-scale-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="relative aspect-video bg-muted">
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src={`https://www.youtube.com/embed/${video.embedId}`}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <Play className="w-4 h-4 text-primary" />
                  <span className="text-sm font-semibold text-primary">{video.organization}</span>
                </div>
                <h3 className="text-xl font-bold mb-2">{video.title}</h3>
                <p className="text-muted-foreground">{video.description}</p>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground">
            Video embeds are placeholders. Replace with official 2025 World AIDS Day videos from UNAIDS and WHO.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Videos;
