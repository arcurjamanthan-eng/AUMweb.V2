import Navigation from "@/components/ui/navigation";
import WhatsAppFloat from "@/components/ui/whatsapp-float";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, FileText, IndianRupee, HelpCircle, Download, Phone } from "lucide-react";
import subsidyImg from "@/assets/solar-subsidy.jpg";

const Subsidy = () => {
  const subsidySteps = [
    {
      step: 1,
      title: "Initial Assessment",
      description: "Free site visit and system sizing based on your electricity consumption and roof area.",
      icon: FileText
    },
    {
      step: 2,
      title: "Document Preparation",
      description: "We help prepare all required documents including property papers, electricity bills, and identity proofs.",
      icon: FileText
    },
    {
      step: 3,
      title: "Online Application",
      description: "Submit application on official MNRE/UPNEDA portal with our technical support and guidance.",
      icon: CheckCircle
    },
    {
      step: 4,
      title: "Approval & Installation",
      description: "Upon approval, we proceed with installation using MNRE-approved components and certified installers.",
      icon: CheckCircle
    },
    {
      step: 5,
      title: "Subsidy Disbursement",
      description: "Subsidy amount is credited directly to your bank account after successful inspection and commissioning.",
      icon: IndianRupee
    }
  ];

  const eligibilityCriteria = [
    "Residential consumers with valid electricity connection",
    "Property ownership or valid lease agreement",
    "Roof area minimum 100 sq ft for 1kW system",
    "No existing solar installation at the premises",
    "Bank account in applicant's name for subsidy disbursement",
    "Valid identity and address proof documents"
  ];

  const subsidyRates = [
    {
      category: "Residential (1-3kW)",
      mnreSubsidy: "₹14,588/kW",
      upnedaSubsidy: "₹15,000/kW",
      totalSubsidy: "Up to 40%",
      maxCapacity: "3kW"
    },
    {
      category: "Residential (4-10kW)",
      mnreSubsidy: "₹14,588/kW (first 3kW)",
      upnedaSubsidy: "₹7,500/kW (above 3kW)",
      totalSubsidy: "Up to 20%",
      maxCapacity: "10kW"
    },
    {
      category: "Commercial/Institutional",
      mnreSubsidy: "₹7,000-10,000/kW",
      upnedaSubsidy: "₹5,000-8,000/kW",
      totalSubsidy: "Up to 20%",
      maxCapacity: "500kW"
    }
  ];

  const financingOptions = [
    {
      bank: "SBI",
      interest: "7.5% - 9.5%",
      tenure: "Up to 10 years",
      features: ["Quick approval", "Minimal documentation", "No collateral for small systems"]
    },
    {
      bank: "HDFC Bank",
      interest: "8.0% - 10.0%",
      tenure: "Up to 15 years",
      features: ["Digital application", "Flexible EMI", "Property as collateral option"]
    },
    {
      bank: "ICICI Bank",
      interest: "8.5% - 11.0%",
      tenure: "Up to 12 years",
      features: ["Solar-specific loans", "Competitive rates", "Quick processing"]
    }
  ];

  const faqs = [
    {
      question: "How much subsidy can I get for rooftop solar?",
      answer: "For residential systems up to 3kW, you can get up to 40% subsidy. For systems above 3kW, the first 3kW gets 40% subsidy and remaining capacity gets 20% subsidy."
    },
    {
      question: "How long does the subsidy application process take?",
      answer: "The complete process typically takes 45-60 days from application submission to subsidy disbursement, depending on government approval timelines."
    },
    {
      question: "What documents are required for subsidy application?",
      answer: "Required documents include property ownership proof, electricity bill, Aadhaar card, PAN card, bank account details, and passport size photographs."
    },
    {
      question: "Can I apply for subsidy after installation?",
      answer: "No, subsidy application must be made before installation. Installing the system before approval will make you ineligible for government subsidies."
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
              Solar <span className="text-primary">Subsidy</span> & Financing
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Get up to 40% government subsidy on your rooftop solar installation
            </p>
          </div>
        </div>
      </section>

      {/* Subsidy Rates */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading font-bold mb-4">Current Subsidy Rates</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Latest MNRE and UPNEDA subsidy rates for rooftop solar installations
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {subsidyRates.map((rate, index) => (
              <Card key={index} className="shadow-card hover:shadow-solar transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-lg">{rate.category}</CardTitle>
                  <Badge variant="secondary" className="w-fit">{rate.totalSubsidy} Subsidy</Badge>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <div className="text-sm text-muted-foreground">MNRE Subsidy</div>
                      <div className="font-semibold">{rate.mnreSubsidy}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">UPNEDA Subsidy</div>
                      <div className="font-semibold">{rate.upnedaSubsidy}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Max Capacity</div>
                      <div className="font-semibold text-primary">{rate.maxCapacity}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-2xl p-8">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-heading font-bold mb-4">Subsidy Calculation Example</h3>
                <div className="space-y-4">
                  <div className="bg-background rounded-lg p-4">
                    <div className="text-sm text-muted-foreground">5kW System Cost</div>
                    <div className="text-xl font-semibold">₹3,00,000</div>
                  </div>
                  <div className="bg-background rounded-lg p-4">
                    <div className="text-sm text-muted-foreground">Total Subsidy (MNRE + UPNEDA)</div>
                    <div className="text-xl font-semibold text-primary">₹73,764</div>
                  </div>
                  <div className="bg-background rounded-lg p-4">
                    <div className="text-sm text-muted-foreground">Final Cost After Subsidy</div>
                    <div className="text-xl font-semibold text-solar-green">₹2,26,236</div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <img 
                  src={subsidyImg} 
                  alt="Solar Subsidy Information"
                  className="w-full h-64 object-cover rounded-lg shadow-card"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading font-bold mb-4">Subsidy Application Process</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Simple 5-step process to get your government subsidy approved
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            {subsidySteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="flex items-start space-x-4 mb-8">
                  <div className="bg-primary text-primary-foreground rounded-full w-12 h-12 flex items-center justify-center font-bold text-lg flex-shrink-0">
                    {step.step}
                  </div>
                  <div className="flex-1">
                    <div className="bg-background rounded-lg p-6 shadow-card">
                      <div className="flex items-center space-x-3 mb-3">
                        <Icon className="h-5 w-5 text-primary" />
                        <h3 className="font-heading font-semibold text-lg">{step.title}</h3>
                      </div>
                      <p className="text-muted-foreground">{step.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Eligibility */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-heading font-bold mb-6">Eligibility Criteria</h2>
              <div className="space-y-4">
                {eligibilityCriteria.map((criteria, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{criteria}</span>
                  </div>
                ))}
              </div>
              <Button variant="hero" className="mt-6">
                <Download className="h-4 w-4 mr-2" />
                Download Application Form
              </Button>
            </div>
            
            <div>
              <h2 className="text-3xl font-heading font-bold mb-6">Financing Options</h2>
              <div className="space-y-4">
                {financingOptions.map((option, index) => (
                  <Card key={index} className="shadow-card">
                    <CardHeader>
                      <div className="flex justify-between items-center">
                        <CardTitle className="text-lg">{option.bank}</CardTitle>
                        <Badge variant="outline">{option.interest}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm text-muted-foreground">Tenure:</span>
                          <span className="text-sm font-medium">{option.tenure}</span>
                        </div>
                        <div className="text-sm text-muted-foreground">Features:</div>
                        <ul className="text-sm space-y-1">
                          {option.features.map((feature, idx) => (
                            <li key={idx} className="flex items-center">
                              <CheckCircle className="h-3 w-3 text-primary mr-2" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Common questions about solar subsidies and financing
            </p>
          </div>
          
          <div className="max-w-3xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <Card key={index} className="shadow-card">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-3">
                    <HelpCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-heading font-semibold mb-2">{faq.question}</h3>
                      <p className="text-muted-foreground">{faq.answer}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-primary to-primary/80">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-heading font-bold text-white mb-4">
            Need Help with Subsidy Application?
          </h2>
          <p className="text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Our experts will guide you through the entire process and ensure maximum subsidy benefits.
          </p>
          <div className="space-x-4">
            <Button variant="secondary" size="lg">Get Free Consultation</Button>
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary">
              <Phone className="h-4 w-4 mr-2" />
              Call Expert: +91 99977 54666
            </Button>
          </div>
        </div>
      </section>

      <WhatsAppFloat />
    </div>
  );
};

export default Subsidy;