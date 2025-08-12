import Navigation from "@/components/ui/navigation";
import WhatsAppFloat from "@/components/ui/whatsapp-float";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, MapPin, Calendar, Zap } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "Residential Rooftop - 5kW System",
      location: "Jalaun, UP",
      capacity: "5kW",
      type: "Grid-Tied",
      completedDate: "March 2024",
      savings: "₹8,000/month",
      image: "/api/placeholder/400/300",
      description: "Complete rooftop solar installation for a residential property with government subsidy benefits."
    },
    {
      id: 2,
      title: "Commercial Installation - 25kW",
      location: "Mainpuri, UP",
      capacity: "25kW",
      type: "Hybrid System",
      completedDate: "February 2024",
      savings: "₹35,000/month",
      image: "/api/placeholder/400/300",
      description: "Large-scale commercial solar installation with battery backup for uninterrupted power supply."
    },
    {
      id: 3,
      title: "Government School - 10kW",
      location: "Jalaun, UP",
      capacity: "10kW",
      type: "Grid-Tied",
      completedDate: "January 2024",
      savings: "₹15,000/month",
      image: "/api/placeholder/400/300",
      description: "Solar installation for government school under UPNEDA scheme with maximum subsidy benefits."
    },
    {
      id: 4,
      title: "Farm House - 7kW System",
      location: "Mainpuri, UP",
      capacity: "7kW",
      type: "Off-Grid",
      completedDate: "December 2023",
      savings: "₹12,000/month",
      image: "/api/placeholder/400/300",
      description: "Off-grid solar system for remote farm house with battery storage for 24/7 power availability."
    },
    {
      id: 5,
      title: "Industrial Unit - 50kW",
      location: "Jalaun, UP",
      capacity: "50kW",
      type: "Grid-Tied",
      completedDate: "November 2023",
      savings: "₹65,000/month",
      image: "/api/placeholder/400/300",
      description: "Large industrial solar installation reducing operational costs and carbon footprint significantly."
    },
    {
      id: 6,
      title: "Residential Complex - 15kW",
      location: "Mainpuri, UP",
      capacity: "15kW",
      type: "Hybrid System",
      completedDate: "October 2023",
      savings: "₹22,000/month",
      image: "/api/placeholder/400/300",
      description: "Multi-unit residential complex with shared solar system and individual metering."
    }
  ];

  const testimonials = [
    {
      name: "Rajesh Kumar",
      location: "Jalaun, UP",
      rating: 5,
      project: "5kW Residential System",
      comment: "Excellent service from AUM Innovation. Professional installation and great after-sales support. My electricity bills have reduced by 80%!"
    },
    {
      name: "Sunita Devi",
      location: "Mainpuri, UP", 
      rating: 5,
      project: "3kW Home System",
      comment: "Very satisfied with the solar installation. The team handled all government paperwork and subsidy applications. Highly recommended!"
    },
    {
      name: "Mohit Industries",
      location: "Jalaun, UP",
      rating: 5,
      project: "25kW Commercial",
      comment: "Professional team with quality products. The system is performing excellently and we're saving thousands every month on electricity costs."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-accent/50 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Our Solar <span className="text-primary">Projects</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Showcasing successful solar installations across Jalaun and Mainpuri
            </p>
          </div>
        </div>
      </section>

      {/* Project Stats */}
      <section className="py-12 bg-gradient-to-r from-primary/5 to-secondary/5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-heading font-bold text-primary">300+</div>
              <div className="text-muted-foreground">Projects Completed</div>
            </div>
            <div>
              <div className="text-3xl font-heading font-bold text-primary">2MW+</div>
              <div className="text-muted-foreground">Total Capacity Installed</div>
            </div>
            <div>
              <div className="text-3xl font-heading font-bold text-primary">500+</div>
              <div className="text-muted-foreground">Happy Customers</div>
            </div>
            <div>
              <div className="text-3xl font-heading font-bold text-primary">₹50L+</div>
              <div className="text-muted-foreground">Annual Savings Generated</div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading font-bold mb-4">Recent Projects</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explore our latest solar installations and see the impact we're making
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <Card key={project.id} className="shadow-card hover:shadow-solar transition-all duration-300 overflow-hidden">
                <div className="aspect-video bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
                  <Zap className="h-16 w-16 text-primary/50" />
                </div>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-heading font-semibold text-lg">{project.title}</h3>
                    <Badge variant="secondary">{project.capacity}</Badge>
                  </div>
                  
                  <div className="space-y-2 mb-4 text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-2" />
                      {project.location}
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-2" />
                      {project.completedDate}
                    </div>
                    <div className="flex items-center">
                      <Zap className="h-4 w-4 mr-2" />
                      Savings: {project.savings}
                    </div>
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-4">{project.description}</p>
                  
                  <div className="flex justify-between items-center">
                    <Badge variant="outline">{project.type}</Badge>
                    <Button variant="ghost" size="sm">View Details</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading font-bold mb-4">Customer Testimonials</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Hear what our satisfied customers have to say about our solar solutions
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="shadow-card">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="flex">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current text-solar-yellow" />
                      ))}
                    </div>
                    <span className="ml-2 text-sm text-muted-foreground">({testimonial.rating}/5)</span>
                  </div>
                  
                  <p className="text-muted-foreground mb-4 italic">"{testimonial.comment}"</p>
                  
                  <div className="border-t pt-4">
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.location}</div>
                    <div className="text-sm text-primary">{testimonial.project}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-primary/80">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-heading font-bold text-white mb-4">
            Ready to Start Your Solar Journey?
          </h2>
          <p className="text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Join hundreds of satisfied customers who are already saving money and helping the environment with solar energy.
          </p>
          <div className="space-x-4">
            <Button variant="secondary" size="lg">Get Free Quote</Button>
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary">
              Call Now: +91 99977 54666
            </Button>
          </div>
        </div>
      </section>

      <WhatsAppFloat />
    </div>
  );
};

export default Projects;