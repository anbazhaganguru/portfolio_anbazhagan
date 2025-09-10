import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { User, Code, Sparkles, Smartphone, ArrowRight } from "lucide-react";

const ServicesSection = () => {
  const services = [
    {
      icon: <User className="h-8 w-8" />,
      title: "Personal Websites",
      description: "Clean, responsive designs to showcase your skills and projects with a professional touch.",
      features: [
        "Custom Portfolio Design",
        "Responsive Layout",
        "SEO Optimization",
        "Fast Loading Speed"
      ],
      color: "from-blue-500/20 to-purple-500/20"
    },
    {
      icon: <Code className="h-8 w-8" />,
      title: "Web Design (Frontend)",
      description: "Building user-friendly interfaces with HTML, CSS, JavaScript, and Bootstrap for modern web experiences.",
      features: [
        "Modern UI/UX Design",
        "Cross-Browser Compatible",
        "Clean Code Structure",
        "Interactive Elements"
      ],
      color: "from-green-500/20 to-emerald-500/20"
    },
    {
      icon: <Sparkles className="h-8 w-8" />,
      title: "UI Enhancements",
      description: "Adding animations, hover effects, and interactive elements for a modern, engaging user experience.",
      features: [
        "Smooth Animations",
        "Hover Effects",
        "Interactive Components",
        "Visual Polish"
      ],
      color: "from-orange-500/20 to-red-500/20"
    },
    {
      icon: <Smartphone className="h-8 w-8" />,
      title: "Responsive Redesign",
      description: "Making existing websites mobile-friendly and visually consistent across all devices and screen sizes.",
      features: [
        "Mobile-First Approach",
        "Device Compatibility",
        "Performance Optimization",
        "Visual Consistency"
      ],
      color: "from-purple-500/20 to-pink-500/20"
    }
  ];

  return (
    <section id="services" className="py-20 relative geometric-bg">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            My <span className="text-accent">Services</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed px-4">
            Comprehensive front-end development services tailored to bring your digital 
            vision to life with modern technologies and best practices.
          </p>
        </div>

        <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-16">
          {services.map((service, index) => (
            <Card key={index} className="project-card border-accent/20 overflow-hidden group">
              <CardContent className="p-0">
                {/* Header with gradient background */}
                <div className={`bg-gradient-to-r ${service.color} p-6 border-b border-accent/10`}>
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-accent/20 rounded-lg text-accent">
                      {service.icon}
                    </div>
                    <h3 className="text-xl font-bold">{service.title}</h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features List */}
                  <div className="space-y-2">
                    <h4 className="font-semibold text-accent mb-3">What's Included:</h4>
                    <ul className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <div className="w-1.5 h-1.5 bg-accent rounded-full"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA Button */}
                  <Button 
                    variant="ghost" 
                    className="w-full group-hover:bg-accent/10 group-hover:text-accent transition-colors duration-300"
                    asChild
                  >
                    <a href="#contact" className="flex items-center justify-center gap-2">
                      Get Started
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Process Section */}
        <div className="text-center">
          <h3 className="text-2xl md:text-3xl font-bold mb-8">
            My <span className="text-accent">Process</span>
          </h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {[
              { step: "01", title: "Discovery", description: "Understanding your needs and goals" },
              { step: "02", title: "Planning", description: "Creating a detailed project roadmap" },
              { step: "03", title: "Development", description: "Building with clean, modern code" },
              { step: "04", title: "Delivery", description: "Testing, optimization, and launch" }
            ].map((process, index) => (
              <div key={index} className="relative">
                <div className="text-center space-y-3">
                  <div className="text-3xl font-bold text-accent">{process.step}</div>
                  <h4 className="font-semibold">{process.title}</h4>
                  <p className="text-sm text-muted-foreground">{process.description}</p>
                </div>
                
                {/* Connector Line */}
                {index < 3 && (
                  <div className="hidden md:block absolute top-4 -right-3 w-6 h-0.5 bg-accent/30"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;