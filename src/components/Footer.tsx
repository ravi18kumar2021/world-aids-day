import { Heart } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-hero text-white py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4">World AIDS Day 2025</h3>
              <p className="text-white/80 text-sm leading-relaxed">
                December 1, 2025 - A global day of awareness, remembrance, and action in the fight against HIV/AIDS.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#about" className="text-white/80 hover:text-white transition-colors">
                    About World AIDS Day
                  </a>
                </li>
                <li>
                  <a href="#statistics" className="text-white/80 hover:text-white transition-colors">
                    Global Statistics
                  </a>
                </li>
                <li>
                  <a href="#resources" className="text-white/80 hover:text-white transition-colors">
                    Resources & Support
                  </a>
                </li>
                <li>
                  <a href="#take-action" className="text-white/80 hover:text-white transition-colors">
                    Take Action
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Sources</h3>
              <ul className="space-y-2 text-sm text-white/80">
                <li>UNAIDS 2025 Global AIDS Update</li>
                <li>World Health Organization (WHO)</li>
                <li>Centers for Disease Control (CDC)</li>
                <li>HIV.gov</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/20 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-sm text-white/80 flex items-center gap-2">
                Built with <Heart className="w-4 h-4 fill-white" /> for World AIDS Day 2025
              </p>
              <p className="text-sm text-white/80">
                © {currentYear} World AIDS Day. Data sources: UNAIDS, WHO, CDC
              </p>
            </div>
            <div className="mt-4 text-center">
              <p className="text-xs text-white/60">
                This page is created for awareness purposes. All statistics and information are sourced from official 
                organizations including UNAIDS, WHO, and CDC. For the most current information, please visit official sources.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
