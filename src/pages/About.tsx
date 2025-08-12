import Navigation from "@/components/ui/navigation";
import WhatsAppFloat from "@/components/ui/whatsapp-float";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, MapPin, Award, Users } from "lucide-react";

const About = () => {
  const features = [
    "MNRE-approved products and certified installers",
    "Complete rooftop solar solutions for residential & commercial",
    "Government subsidy assistance and financing guidance",
    "Comprehensive after-sales service and maintenance",
    "Trusted partnerships with leading solar brands",
    "Serving Jalaun and Mainpuri districts"
  ];

  const stats = [
    { icon: Award, label: "Years Experience", value: "5+" },
    { icon: Users, label: "Happy Customers", value: "500+" },
    { icon: CheckCircle, label: "Projects Completed", value: "300+" },
    { icon: MapPin, label: "Service Areas", value: "2 Districts" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-accent/50 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              About <span className="text-primary">Arc Urja Manthan</span> Solar Solution
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Harvesting Sun's Energy for Sustainable Tomorrow in Uttar Pradesh
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl font-heading font-bold mb-6">Our Mission & Vision</h2>
              <p className="text-lg text-muted-foreground mb-6">
                Arc Urja Manthan Solar Solution is a leading solar products reseller and installation service provider 
                based in Nainapur, Jalaun, Uttar Pradesh. We specialize in MNRE-approved solar modules, inverters, 
                and complete rooftop solar solutions.
              </p>
              <p className="text-lg text-muted-foreground mb-6">
                Our services cover residential, commercial, and government clients in Jalaun and Mainpuri districts. 
                We provide comprehensive installation, after-sales service, and support for government subsidy schemes, 
                ensuring maximum energy savings and long-term reliability for our customers.
              </p>
              <div className="space-y-3">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                    <span className="text-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-8">
              <h3 className="text-2xl font-heading font-bold mb-6 text-center">Why Choose Us?</h3>
              <div className="grid grid-cols-2 gap-6">
                {stats.map((stat, index) => {
                  const Icon = stat.icon;
                  return (
                    <div key={index} className="text-center">
                      <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                        <Icon className="h-8 w-8 text-primary" />
                      </div>
                      <div className="text-2xl font-heading font-bold text-primary">{stat.value}</div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Service Areas */}
          <Card className="mb-16">
            <CardContent className="p-8">
              <div className="text-center">
                <h3 className="text-2xl font-heading font-bold mb-4">Service Areas</h3>
                <p className="text-muted-foreground mb-6">
                  We proudly serve the following districts in Uttar Pradesh:
                </p>
                <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
                  <div className="bg-primary/5 rounded-lg p-6">
                    <MapPin className="h-8 w-8 text-primary mx-auto mb-3" />
                    <h4 className="font-heading font-semibold text-lg mb-2">Jalaun District</h4>
                    <p className="text-muted-foreground text-sm">
                      Complete solar solutions for residential and commercial properties
                    </p>
                  </div>
                  <div className="bg-secondary/10 rounded-lg p-6">
                    <MapPin className="h-8 w-8 text-primary mx-auto mb-3" />
                    <h4 className="font-heading font-semibold text-lg mb-2">Mainpuri District</h4>
                    <p className="text-muted-foreground text-sm">
                      Government and institutional solar installations with subsidy support
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Certifications */}
          <div className="text-center">
            <h3 className="text-2xl font-heading font-bold mb-8">Certifications & Partners</h3>
            <div className="flex flex-wrap justify-center items-center gap-8 opacity-70">
              <div className="bg-muted rounded-lg px-6 py-3 font-semibold">MNRE Approved</div>
              <div className="bg-muted rounded-lg px-6 py-3 font-semibold">UPNEDA Certified</div>
              <div className="bg-muted rounded-lg px-6 py-3 font-semibold">Vikram Solar Partner</div>
              <div className="bg-muted rounded-lg px-6 py-3 font-semibold">Adani Solar Authorized</div>
            </div>
          </div>
        </div>
      </section>

      <WhatsAppFloat />
    </div>
  );
};

export default About;