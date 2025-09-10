import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, Briefcase, Trophy } from "lucide-react";

const AboutSection = () => {
  const experiences = [
    {
      icon: <GraduationCap className="h-6 w-6" />,
      title: "Education",
      items: [
        {
          degree: "BCA in Computer Applications",
          institution: "Sri Sankara Arts and Science",
          year: "2025",
          status: "Current"
        },
        {
          degree: "Higher Secondary Education",
          institution: "Pachaiyappa's (Aided) HSS, Kanchipuram",
          year: "2022",
          status: "Completed"
        }
      ]
    },
    {
      icon: <Briefcase className="h-6 w-6" />,
      title: "Experience",
      items: [
        {
          role: "Freelance Web Developer",
          company: "Self-Employed",
          period: "2025 - Present",
          description: "Developing personal portfolios, small business websites, and landing pages"
        },
        {
          role: "Front-End Developer",
          company: "Project-Based Work",
          period: "2024 - 2025",
          description: "Built responsive web pages with HTML, CSS, Bootstrap; collaborated with designers"
        }
      ]
    },
    {
      icon: <Trophy className="h-6 w-6" />,
      title: "Achievements",
      items: [
        {
          project: "Sports Event Management Web App",
          description: "Developed using HTML, CSS, JavaScript for college project",
          highlight: "Tournament management system with player registration"
        }
      ]
    }
  ];

  return (
    <section id="about" className="py-20 relative geometric-bg">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            About <span className="text-accent">Me</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed px-4">
            I'm a passionate front-end developer with a strong foundation in modern web technologies. 
            My journey in web development started during my college years, and I've been dedicated to 
            creating beautiful, responsive, and user-friendly web applications ever since.
          </p>
        </div>

        <div className="mb-16">
          <Card className="project-card border-accent/20">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-6 text-center">My Story</h3>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  As a Computer Applications student at Sri Sankara Arts and Science College, I discovered 
                  my passion for front-end development through hands-on projects and continuous learning. 
                  My enthusiasm for creating digital experiences that users love drives me to stay updated 
                  with the latest web technologies and design trends.
                </p>
                <p>
                  Throughout my academic journey, I've developed a strong foundation in HTML, CSS, JavaScript, 
                  and Bootstrap, while also gaining valuable experience in responsive design and cross-browser 
                  compatibility. I believe in writing clean, maintainable code and creating interfaces that 
                  are not just visually appealing but also highly functional.
                </p>
                <p>
                  Currently working as a freelance web developer, I help businesses and individuals establish 
                  their online presence through custom websites and web applications. Every project is an 
                  opportunity to learn something new and deliver exceptional value to my clients.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {experiences.map((experience, index) => (
            <Card key={index} className="project-card border-accent/20 h-full">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-accent/10 rounded-lg text-accent">
                    {experience.icon}
                  </div>
                  <h3 className="text-xl font-bold">{experience.title}</h3>
                </div>

                <div className="space-y-4">
                  {experience.items.map((item, itemIndex) => (
                    <div key={itemIndex} className="border-l-2 border-accent/20 pl-4 pb-4 last:pb-0">
                      <div className="space-y-2">
                        {/* Education Items */}
                        {item.degree && (
                          <>
                            <h4 className="font-semibold text-accent">{item.degree}</h4>
                            <p className="text-sm text-muted-foreground">{item.institution}</p>
                            <p className="text-sm font-medium">
                              {item.year} • <span className="text-accent">{item.status}</span>
                            </p>
                          </>
                        )}

                        {/* Experience Items */}
                        {item.role && (
                          <>
                            <h4 className="font-semibold text-accent">{item.role}</h4>
                            <p className="text-sm text-muted-foreground">{item.company}</p>
                            <p className="text-sm font-medium text-accent">{item.period}</p>
                            {item.description && (
                              <p className="text-sm text-muted-foreground">{item.description}</p>
                            )}
                          </>
                        )}

                        {/* Achievement Items */}
                        {item.project && (
                          <>
                            <h4 className="font-semibold text-accent">{item.project}</h4>
                            <p className="text-sm text-muted-foreground">{item.description}</p>
                            {item.highlight && (
                              <p className="text-sm font-medium text-accent">{item.highlight}</p>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;