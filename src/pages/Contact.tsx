import { useState } from "react";
import Navigation from "@/components/ui/navigation";
import WhatsAppFloat from "@/components/ui/whatsapp-float";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Phone, Mail, Clock, MessageCircle, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    systemSize: '',
    propertyType: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "Thank you for your inquiry. We'll contact you within 24 hours.",
    });
    setFormData({
      name: '',
      email: '',
      phone: '',
      location: '',
      systemSize: '',
      propertyType: '',
      message: ''
    });
  };

  const handleInputChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Office Address",
      details: ["Arc Urja Manthan Solar Solution", "Nainapur, Jalaun", "Uttar Pradesh - 285001"],
      action: "Get Directions"
    },
    {
      icon: Phone,
      title: "Phone Numbers",
      details: ["+91 99977 54666", "+91 85470 12345", "Available 9 AM - 7 PM"],
      action: "Call Now"
    },
    {
      icon: Mail,
      title: "Email Address",
      details: ["info@auminnovation.com", "sales@auminnovation.com", "Response within 24 hours"],
      action: "Send Email"
    },
    {
      icon: Clock,
      title: "Working Hours",
      details: ["Monday - Saturday: 9:00 AM - 7:00 PM", "Sunday: 10:00 AM - 5:00 PM", "24/7 Emergency Support"],
      action: "Emergency Call"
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
              Contact <span className="text-primary">AUM Innovation</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Get in touch for free solar consultation and quotes
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="text-2xl font-heading">Get Free Solar Quote</CardTitle>
                  <p className="text-muted-foreground">
                    Fill out the form below and our solar experts will contact you within 24 hours
                  </p>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          value={formData.name}
                          onChange={(e) => handleInputChange('name', e.target.value)}
                          placeholder="Enter your full name"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input
                          id="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => handleInputChange('phone', e.target.value)}
                          placeholder="+91 99999 99999"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        placeholder="your.email@example.com"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="location">Location *</Label>
                      <Input
                        id="location"
                        value={formData.location}
                        onChange={(e) => handleInputChange('location', e.target.value)}
                        placeholder="City, District, State"
                        required
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="propertyType">Property Type</Label>
                        <Select value={formData.propertyType} onValueChange={(value) => handleInputChange('propertyType', value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select property type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="residential">Residential</SelectItem>
                            <SelectItem value="commercial">Commercial</SelectItem>
                            <SelectItem value="industrial">Industrial</SelectItem>
                            <SelectItem value="agricultural">Agricultural</SelectItem>
                            <SelectItem value="institutional">Institutional</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="systemSize">Desired System Size</Label>
                        <Select value={formData.systemSize} onValueChange={(value) => handleInputChange('systemSize', value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select system size" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1-3kw">1-3 kW</SelectItem>
                            <SelectItem value="3-5kw">3-5 kW</SelectItem>
                            <SelectItem value="5-10kw">5-10 kW</SelectItem>
                            <SelectItem value="10-25kw">10-25 kW</SelectItem>
                            <SelectItem value="25kw+">25 kW+</SelectItem>
                            <SelectItem value="not-sure">Not Sure</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Message</Label>
                      <Textarea
                        id="message"
                        value={formData.message}
                        onChange={(e) => handleInputChange('message', e.target.value)}
                        placeholder="Tell us about your solar requirements, roof type, monthly electricity consumption, etc."
                        rows={4}
                      />
                    </div>

                    <Button type="submit" variant="hero" size="lg" className="w-full">
                      <Send className="h-4 w-4 mr-2" />
                      Send Inquiry
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div className="space-y-6">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <Card key={index} className="shadow-card hover:shadow-solar transition-all duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="bg-primary/10 rounded-lg p-3">
                          <Icon className="h-6 w-6 text-primary" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-heading font-semibold text-lg mb-2">{info.title}</h3>
                          <div className="space-y-1">
                            {info.details.map((detail, idx) => (
                              <p key={idx} className="text-muted-foreground text-sm">{detail}</p>
                            ))}
                          </div>
                          <Button variant="outline" size="sm" className="mt-3">
                            {info.action}
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}

              {/* WhatsApp Card */}
              <Card className="shadow-card bg-gradient-to-br from-green-50 to-green-100 border-green-200">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="bg-green-500 rounded-lg p-3">
                      <MessageCircle className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-heading font-semibold text-lg mb-2">WhatsApp Support</h3>
                      <p className="text-muted-foreground text-sm mb-3">
                        Get instant responses on WhatsApp for quick queries and support
                      </p>
                      <Button 
                        variant="default" 
                        size="sm" 
                        className="bg-green-500 hover:bg-green-600"
                        onClick={() => {
                          const message = encodeURIComponent("Hi! I'm interested in solar solutions. Please provide more information.");
                          window.open(`https://wa.me/919997754666?text=${message}`, '_blank');
                        }}
                      >
                        <MessageCircle className="h-4 w-4 mr-2" />
                        Chat on WhatsApp
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-heading font-bold mb-4">Visit Our Office</h2>
            <p className="text-muted-foreground">
              Located in Nainapur, Jalaun - serving customers across Jalaun and Mainpuri districts
            </p>
          </div>
          
          <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-8 text-center">
            <MapPin className="h-16 w-16 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-heading font-semibold mb-2">Arc Urja Manthan Solar Solution</h3>
            <p className="text-muted-foreground mb-4">
              Nainapur, Jalaun, Uttar Pradesh - 285001
            </p>
            <p className="text-sm text-muted-foreground mb-6">
              Serving Jalaun and Mainpuri districts with complete solar solutions
            </p>
            <Button variant="outline">
              <MapPin className="h-4 w-4 mr-2" />
              Get Directions
            </Button>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-heading font-bold mb-4">Service Coverage</h2>
            <p className="text-muted-foreground">
              We provide solar installation and maintenance services across these areas
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="shadow-card text-center">
              <CardContent className="p-8">
                <MapPin className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-heading font-semibold mb-2">Jalaun District</h3>
                <p className="text-muted-foreground mb-4">
                  Complete coverage including Jalaun city, Konch, Kalpi, and surrounding areas
                </p>
                <div className="text-sm text-muted-foreground">
                  <div>• Residential solar installations</div>
                  <div>• Commercial & industrial projects</div>
                  <div>• Government subsidy assistance</div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="shadow-card text-center">
              <CardContent className="p-8">
                <MapPin className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-heading font-semibold mb-2">Mainpuri District</h3>
                <p className="text-muted-foreground mb-4">
                  Serving Mainpuri city, Bhongaon, Karhal, and nearby locations
                </p>
                <div className="text-sm text-muted-foreground">
                  <div>• Agricultural solar solutions</div>
                  <div>• Institutional installations</div>
                  <div>• Maintenance & support services</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <WhatsAppFloat />
    </div>
  );
};

export default Contact;