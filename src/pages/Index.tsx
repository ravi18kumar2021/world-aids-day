import Hero from "@/components/Hero";
import About from "@/components/About";
import Statistics from "@/components/Statistics";
import Timeline from "@/components/Timeline";
import Videos from "@/components/Videos";
import Resources from "@/components/Resources";
import TakeAction from "@/components/TakeAction";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <About />
      <Statistics />
      <Timeline />
      <Videos />
      <Resources />
      <TakeAction />
      <Footer />
    </div>
  );
};

export default Index;
