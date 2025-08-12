import Navigation from "@/components/ui/navigation";
import WhatsAppFloat from "@/components/ui/whatsapp-float";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Sun, 
  Zap, 
  Shield, 
  Award, 
  Users, 
  TrendingUp,
  ArrowRight,
  Phone,
  CheckCircle,
  Settings,
  Wrench,
  FileText
} from "lucide-react";
import heroImage from "@/assets/hero-solar-rooftop.jpg";
import solarInstallationImg from "@/assets/solar-installation-service.jpg";
import solarProductsImg from "@/assets/solar-products.jpg";

const Index = () => {
  const stats = [
    { icon: Users, number: "500+", label: "Happy Customers" },
    { icon: Zap, number: "2MW+", label: "Capacity Installed" },
    { icon: Award, number: "300+", label: "Projects Completed" },
    { icon: TrendingUp, number: "₹50L+", label: "Annual Savings" }
  ];

  const services = [
    {
      icon: Settings,
      title: "Solar Installation",
      description: "Professional rooftop solar system installation with MNRE-approved components and certified technicians.",
      features: ["Site Assessment", "System Design", "Grid Connection", "Performance Testing"]
    },
    {
      icon: Sun,
      title: "Product Supply",
      description: "High-quality solar modules, inverters, and balance of system components from trusted manufacturers.",
      features: ["N-Type TOPCon", "Mono PERC", "Hybrid Inverters", "Grid-Tied Systems"]
    },
    {
      icon: Wrench,
      title: "Maintenance & AMC",
      description: "Comprehensive maintenance services and Annual Maintenance Contracts for optimal system performance.",
      features: ["Regular Cleaning", "Performance Monitoring", "Preventive Care", "Warranty Support"]
    },
    {
      icon: FileText,
      title: "Subsidy Assistance",
      description: "Expert guidance for MNRE and UPNEDA subsidy applications with complete documentation support.",
      features: ["Application Filing", "Document Preparation", "Government Liaison", "Approval Follow-up"]
    }
  ];

  const certifications = [
    "MNRE Approved Dealer",
    "UPNEDA Certified",
    "Vikram Solar Partner", 
    "Adani Solar Authorized"
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="Solar Rooftop Installation" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6 animate-fade-in">
              Harvesting Sun's Energy for
              <span className="text-solar-yellow block mt-2">Sustainable Tomorrow</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-3xl mx-auto">
              MNRE-approved solar solutions in Jalaun & Mainpuri, UP. Get up to 40% government subsidy 
              on rooftop solar installations with professional service and lifetime support.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button variant="hero" size="xl" className="animate-glow">
                Get Free Quote
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="outline" size="xl" className="border-white text-white hover:bg-white hover:text-foreground">
                <Phone className="mr-2 h-5 w-5" />
                Call +91 99977 54666
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="text-center">
                    <Icon className="h-8 w-8 mx-auto mb-2 text-solar-yellow" />
                    <div className="text-2xl font-bold">{stat.number}</div>
                    <div className="text-sm text-white/80">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-16 bg-gradient-to-br from-accent/30 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
              Leading Solar Solutions Provider in <span className="text-primary">Uttar Pradesh</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-3xl mx-auto">
              Arc Urja Manthan Solar Solution specializes in MNRE-approved solar modules, inverters, and complete 
              rooftop solar solutions. Based in Nainapur, Jalaun, we serve residential, commercial, and government 
              clients across Jalaun and Mainpuri districts with installation, after-sales service, and government 
              subsidy assistance.
            </p>
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              {["Residential Solar", "Commercial Installation", "Government Projects", "Subsidy Support"].map((tag, index) => (
                <Badge key={index} variant="secondary" className="px-4 py-2">
                  {tag}
                </Badge>
              ))}
            </div>
            <Button variant="outline" size="lg">
              Learn More About Us
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
              Complete Solar <span className="text-primary">Solutions</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From consultation to installation and maintenance, we provide end-to-end solar energy solutions
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={index} className="shadow-card hover:shadow-solar transition-all duration-300 text-center group">
                  <CardContent className="p-6">
                    <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="font-heading font-semibold text-lg mb-3">{service.title}</h3>
                    <p className="text-muted-foreground text-sm mb-4">{service.description}</p>
                    <div className="space-y-1">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center justify-center text-xs text-muted-foreground">
                          <CheckCircle className="h-3 w-3 text-primary mr-1" />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="text-center">
            <Button variant="hero" size="lg">
              View All Services
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Subsidy Highlight */}
      <section className="py-16 bg-gradient-to-r from-primary/5 to-secondary/5">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
                Get Up to <span className="text-primary">40% Government Subsidy</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Take advantage of MNRE and UPNEDA subsidies for rooftop solar installations. We handle 
                all paperwork and ensure maximum subsidy benefits for our customers.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span>Up to ₹14,588/kW MNRE subsidy for residential systems</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span>Additional UPNEDA state subsidy benefits</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span>Complete documentation and application support</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span>Expert guidance throughout the approval process</span>
                </div>
              </div>
              <Button variant="hero" size="lg">
                Learn About Subsidies
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
            <div className="relative">
              <img 
                src={solarInstallationImg} 
                alt="Solar Installation Service" 
                className="w-full h-80 object-cover rounded-2xl shadow-card"
              />
              <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground rounded-2xl p-6 shadow-glow">
                <div className="text-2xl font-bold">Save 40%</div>
                <div className="text-sm">on Installation Cost</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Showcase */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img 
                src={solarProductsImg} 
                alt="Solar Products" 
                className="w-full h-80 object-cover rounded-2xl shadow-card"
              />
              <div className="absolute -top-6 -left-6 bg-secondary text-secondary-foreground rounded-2xl p-6 shadow-glow">
                <div className="text-2xl font-bold">MNRE</div>
                <div className="text-sm">Approved Products</div>
              </div>
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
                Premium <span className="text-primary">Solar Products</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                We supply only MNRE-approved solar modules and components from leading manufacturers, 
                ensuring maximum efficiency and long-term reliability for your solar investment.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div>
                  <h4 className="font-semibold mb-2">Solar Modules</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• N-Type TOPCon Bifacial</li>
                    <li>• Mono PERC & Bifacial</li>
                    <li>• High Efficiency Panels</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Inverters</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Grid-Tied Inverters</li>
                    <li>• Hybrid Systems</li>
                    <li>• Off-Grid Solutions</li>
                  </ul>
                </div>
              </div>
              <Button variant="hero" size="lg">
                View All Products
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-heading font-bold mb-8">
            Trusted <span className="text-primary">Certifications</span> & Partners
          </h2>
          <div className="flex flex-wrap justify-center items-center gap-8 mb-8">
            {certifications.map((cert, index) => (
              <div key={index} className="bg-background rounded-lg px-6 py-4 shadow-card">
                <span className="font-semibold text-foreground">{cert}</span>
              </div>
            ))}
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our certifications and partnerships ensure that you receive the highest quality solar solutions 
            with complete compliance to government standards and regulations.
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-primary/80">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            Ready to Switch to Solar Energy?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-3xl mx-auto">
            Get a free consultation and quote for your rooftop solar installation. 
            Start saving on electricity bills while contributing to a greener future.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="xl">
              Get Free Quote Today
            </Button>
            <Button variant="outline" size="xl" className="border-white text-white hover:bg-white hover:text-primary">
              <Phone className="mr-2 h-5 w-5" />
              Call +91 99977 54666
            </Button>
          </div>
        </div>
      </section>

      <WhatsAppFloat />
    </div>
  );
};

export default Index;
