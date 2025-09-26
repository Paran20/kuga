import { Button } from "@/components/ui/button";
import { ArrowRight, Mail, Linkedin } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

export function Hero() {
  const scrollToProjects = () => {
    const element = document.querySelector("#projects");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Engineering background"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-hero"></div>
      </div>

      {/* Floating Particles */}
      <div className="particles absolute inset-0 z-10">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 6 + 2}px`,
              height: `${Math.random() * 6 + 2}px`,
              animationDelay: `${Math.random() * 6}s`,
              animationDuration: `${Math.random() * 3 + 4}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="text-center max-w-4xl mx-auto">
          {/* Main Title */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold mb-6 animate-fade-in">
            <span className="gradient-text">Kugaparan</span>
            <br />
            <span className="text-text-primary">Suntharalingam</span>
          </h1>

          {/* Subtitle */}
          <div className="text-lg md:text-xl lg:text-2xl text-text-secondary mb-8 animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <p className="mb-2">Chemical & Process Engineering Student</p>
            <p className="text-accent font-medium">Data Analytics Enthusiast | Problem Solver</p>
          </div>

          {/* Description */}
          <p className="text-base md:text-lg text-text-muted max-w-2xl mx-auto mb-12 leading-relaxed animate-slide-up" style={{ animationDelay: "0.4s" }}>
            Motivated engineering student at University of Moratuwa with strong foundations in 
            thermodynamics, process systems, and data analysis. Passionate about applying 
            technical knowledge to solve real-world engineering challenges.
          </p>

          {/* CTA Buttons */}
          <div className="flex justify-center mb-12 animate-slide-up" style={{ animationDelay: "0.6s" }}>
            <Button
              onClick={scrollToProjects}
              size="lg"
              className="bg-gradient-primary text-primary-foreground hover:shadow-glow hover:scale-105 transition-all duration-300 font-semibold px-8 py-3"
            >
              View Projects
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-text-muted animate-slide-up" style={{ animationDelay: "0.8s" }}>
            <a
              href="mailto:skugaparan2@gmail.com"
              className="flex items-center gap-2 hover:text-primary transition-colors duration-300 group"
            >
              <Mail className="h-4 w-4 group-hover:scale-110 transition-transform duration-300" />
              skugaparan2@gmail.com
            </a>
            
            <div className="hidden sm:block w-px h-4 bg-border"></div>
            
            <a
              href="https://linkedin.com/in/kugaparan"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-primary transition-colors duration-300 group"
            >
              <Linkedin className="h-4 w-4 group-hover:scale-110 transition-transform duration-300" />
              linkedin.com/in/kugaparan
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 animate-pulse-slow">
        <div className="w-6 h-10 border-2 border-primary/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-float"></div>
        </div>
      </div>
    </section>
  );
}