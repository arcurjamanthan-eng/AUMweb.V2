import Navigation from "@/components/ui/navigation";
import WhatsAppFloat from "@/components/ui/whatsapp-float";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, Zap, Settings, Shield, Wrench } from "lucide-react";
import solarProductsImg from "@/assets/solar-products.jpg";
import solarInstallationImg from "@/assets/solar-installation-service.jpg";

const Products = () => {
  const solarModules = [
    {
      name: "N-Type TOPCon Bifacial",
      power: "540W - 580W",
      efficiency: "21.5% - 22.2%",
      features: ["Bifacial technology", "Higher efficiency", "Temperature resilience"]
    },
    {
      name: "Mono PERC",
      power: "330W - 540W", 
      efficiency: "19.5% - 21.0%",
      features: ["PERC technology", "Reliable performance", "Cost-effective"]
    },
    {
      name: "Bifacial Mono PERC",
      power: "400W - 530W",
      efficiency: "20.0% - 21.5%",
      features: ["Dual-sided generation", "Enhanced yield", "Premium quality"]
    },
    {
      name: "Mono c-Si PERC (Full Cell)",
      power: "320W - 400W",
      efficiency: "19.0% - 20.5%",
      features: ["Full cell design", "Proven technology", "Long warranty"]
    }
  ];

  const inverters = [
    {
      name: "Grid-Tied Inverter",
      capacity: "1kW - 50kW",
      type: "String Inverter",
      features: ["High efficiency", "Grid synchronization", "Remote monitoring"]
    },
    {
      name: "Hybrid Inverter",
      capacity: "3kW - 20kVA",
      type: "Battery Compatible",
      features: ["Grid + Battery backup", "Smart switching", "Load management"]
    },
    {
      name: "Off-Grid Inverter",
      capacity: "1kW - 10kW",
      type: "Standalone System",
      features: ["Battery charging", "Pure sine wave", "Overload protection"]
    }
  ];

  const services = [
    {
      icon: Settings,
      title: "Solar Installation",
      description: "Professional rooftop solar system installation with certified technicians and quality assurance.",
      features: ["Site assessment", "System design", "Professional installation", "Grid connection"]
    },
    {
      icon: Wrench,
      title: "Maintenance & AMC",
      description: "Comprehensive maintenance services and Annual Maintenance Contracts for optimal system performance.",
      features: ["Regular cleaning", "Performance monitoring", "Preventive maintenance", "Warranty support"]
    },
    {
      icon: Shield,
      title: "Government Subsidy Assistance",
      description: "Expert guidance for MNRE and UPNEDA subsidy applications and documentation support.",
      features: ["Subsidy application", "Documentation help", "Government liaison", "Approval follow-up"]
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
              Solar <span className="text-primary">Products</span> & Services
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              MNRE-approved solar solutions for every energy need
            </p>
          </div>
        </div>
      </section>

      {/* Solar Modules */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading font-bold mb-4">Solar Modules</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              High-efficiency MNRE-approved solar panels from trusted manufacturers
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {solarModules.map((module, index) => (
              <Card key={index} className="shadow-card hover:shadow-solar transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-lg">{module.name}</CardTitle>
                  <div className="flex justify-between">
                    <Badge variant="secondary">{module.power}</Badge>
                    <Badge variant="outline">{module.efficiency}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {module.features.map((feature, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground flex items-center">
                        <Zap className="h-3 w-3 text-primary mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button variant="outline" size="sm" className="w-full mt-4">
                    <Download className="h-4 w-4 mr-2" />
                    Datasheet
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-2xl p-8">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-heading font-bold mb-4">Premium Solar Products</h3>
                <p className="text-muted-foreground mb-6">
                  We supply only MNRE-approved solar modules and components from leading manufacturers 
                  including Vikram Solar, Adani Solar, and other tier-1 brands, ensuring maximum 
                  efficiency and long-term reliability.
                </p>
                <Button variant="hero">View All Products</Button>
              </div>
              <div className="relative">
                <img 
                  src={solarProductsImg} 
                  alt="Solar Products"
                  className="w-full h-64 object-cover rounded-lg shadow-card"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Inverters */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading font-bold mb-4">Solar Inverters</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              High-quality inverters for grid-tied, hybrid, and off-grid solar systems
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {inverters.map((inverter, index) => (
              <Card key={index} className="shadow-card hover:shadow-solar transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-lg">{inverter.name}</CardTitle>
                  <div className="flex justify-between">
                    <Badge variant="secondary">{inverter.capacity}</Badge>
                    <Badge variant="outline">{inverter.type}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-4">
                    {inverter.features.map((feature, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground flex items-center">
                        <Zap className="h-3 w-3 text-primary mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button variant="outline" size="sm" className="w-full">
                    <Download className="h-4 w-4 mr-2" />
                    Specifications
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading font-bold mb-4">Our Services</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Complete solar solutions from design to maintenance
            </p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={index} className="shadow-card hover:shadow-solar transition-all duration-300 text-center">
                  <CardHeader>
                    <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-6">{service.description}</p>
                    <ul className="space-y-2 text-left">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground flex items-center">
                          <Zap className="h-3 w-3 text-primary mr-2" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-2xl p-8">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div className="relative">
                <img 
                  src={solarInstallationImg} 
                  alt="Solar Installation Service"
                  className="w-full h-64 object-cover rounded-lg shadow-card"
                />
              </div>
              <div>
                <h3 className="text-2xl font-heading font-bold mb-4">Professional Installation</h3>
                <p className="text-muted-foreground mb-6">
                  Our certified technicians ensure safe, efficient, and code-compliant solar installations. 
                  We handle everything from permits and grid connection to system commissioning and 
                  performance testing.
                </p>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center">
                    <Shield className="h-4 w-4 text-primary mr-2" />
                    <span className="text-sm">5-year installation warranty</span>
                  </div>
                  <div className="flex items-center">
                    <Zap className="h-4 w-4 text-primary mr-2" />
                    <span className="text-sm">25-year module performance guarantee</span>
                  </div>
                </div>
                <Button variant="hero">Get Installation Quote</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <WhatsAppFloat />
    </div>
  );
};

export default Products;