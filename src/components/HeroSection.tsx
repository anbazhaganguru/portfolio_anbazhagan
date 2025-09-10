import { Button } from "@/components/ui/button";
const profileImage = "/lovable-uploads/0d1c6af9-3001-4542-9ea3-712e14a52f33.png";
import { ArrowDown, Download, Mail } from "lucide-react";

const HeroSection = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative geometric-bg pt-20">
      <div className="container mx-auto px-4 py-20">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left space-y-6 z-10">
            <div className="space-y-2">
              <p className="text-accent text-sm sm:text-lg font-medium">HELLO</p>
              <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
                I'M <span className="hero-title">ANBAZHAGAN G</span>
              </h1>
              <div className="text-lg sm:text-xl md:text-2xl text-muted-foreground">
                <span>PASSIONATE </span>
                <span className="text-accent font-semibold">FRONT-END</span>
                <span> DEVELOPER</span>
              </div>
            </div>
            
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed">
              Specializing in building responsive, user-friendly web applications with modern 
              technologies. I create digital experiences that combine beautiful design with 
              seamless functionality.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4 items-center sm:items-start justify-center sm:justify-start">
              <Button 
                size="lg" 
                className="glow-effect bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-6 sm:px-8 py-3 w-full sm:w-auto"
                asChild
              >
                <a href="#portfolio" className="flex items-center justify-center">
                  View Portfolio
                  <ArrowDown className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-accent text-accent hover:bg-accent hover:text-accent-foreground px-6 sm:px-8 py-3 w-full sm:w-auto"
                asChild
              >
                <a href="#contact" className="flex items-center justify-center">
                  <Mail className="mr-2 h-4 w-4" />
                  Contact Me
                </a>
              </Button>
            </div>
          </div>

          {/* Profile Image */}
          <div className="flex-1 max-w-xs sm:max-w-md lg:max-w-lg z-10 mt-8 lg:mt-0">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-primary rounded-2xl blur-2xl opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>
              <img
                src={profileImage}
                alt="Anbazhagan G - Front-end Developer"
                className="relative rounded-2xl w-full h-auto shadow-elegant border-2 border-accent/20 group-hover:border-accent/40 transition-all duration-500"
              />
              <div className="absolute top-3 sm:top-4 right-3 sm:right-4 bg-accent text-accent-foreground rounded-full p-1.5 sm:p-2">
                <Download className="h-3 w-3 sm:h-4 sm:w-4" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;