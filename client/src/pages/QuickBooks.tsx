import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CERTIFICATIONS } from "@/const";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import { CheckCircle2, Settings, GraduationCap, Wrench, RefreshCw } from "lucide-react";

export default function QuickBooks() {
  const qbServices = [
    {
      icon: <Settings className="h-12 w-12 text-primary" />,
      title: "Setup & Implementation",
      features: [
        "Custom chart of accounts design",
        "Company file setup and configuration",
        "User permissions and access controls",
        "Integration with banks and credit cards",
        "Third-party app integrations",
        "Best practices implementation"
      ]
    },
    {
      icon: <GraduationCap className="h-12 w-12 text-primary" />,
      title: "Training & Support",
      features: [
        "Personalized one-on-one training sessions",
        "Remote training at your convenience",
        "Customized training materials",
        "Ongoing support as questions arise",
        "Best practices guidance",
        "Industry-specific workflows"
      ]
    },
    {
      icon: <Wrench className="h-12 w-12 text-primary" />,
      title: "Troubleshooting & Cleanup",
      features: [
        "File cleanup and error correction",
        "Data integrity verification",
        "Performance optimization",
        "Inventory management troubleshooting",
        "Advanced inventory setup",
        "Report customization"
      ]
    },
    {
      icon: <RefreshCw className="h-12 w-12 text-primary" />,
      title: "Upgrades & Migration",
      features: [
        "QuickBooks version upgrades",
        "Migration from Quicken or other software",
        "Desktop to Online conversion",
        "Data backup and security",
        "Multi-company file management",
        "Year-end file management"
      ]
    }
  ];

  return (
    <>
      <SEOHead
        title="QuickBooks Help | Advanced ProAdvisor in Newark, Delaware"
        description="Expert QuickBooks setup, training, and support from Advanced Certified ProAdvisors. Serving Newark, Wilmington & Delaware Valley. Desktop, Online & Enterprise certified."
        keywords="QuickBooks ProAdvisor Delaware, QuickBooks setup Newark, QuickBooks training Delaware, QuickBooks support Wilmington, QuickBooks consultant"
      />
      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-1">
          {/* Hero Section */}
          <section className="bg-gradient-to-br from-primary/10 to-secondary/10 py-16">
            <div className="container">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">QuickBooks Help</h1>
              <p className="text-xl text-muted-foreground max-w-2xl">
                Expert QuickBooks support from Advanced Certified ProAdvisors serving Delaware
              </p>
            </div>
          </section>

          {/* Intro */}
          <section className="py-20">
            <div className="container max-w-4xl">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  QuickBooks Expertise You Can Trust
                </h2>
                <p className="text-lg text-muted-foreground">
                  As Advanced Certified QuickBooks Desktop ProAdvisors, along with certifications in QuickBooks Online and Enterprise, we provide expert QuickBooks support for businesses throughout Newark, Wilmington, and the Delaware Valley.
                </p>
              </div>

              {/* Certifications Display */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
                {CERTIFICATIONS.filter(cert => cert.name.includes("QuickBooks")).map((cert, index) => (
                  <div key={index} className="bg-card p-4 rounded-lg border">
                    <img
                      src={cert.image}
                      alt={cert.name}
                      className="w-full h-auto object-contain"
                      title={cert.name}
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Services Grid */}
          <section className="py-20 bg-muted/30">
            <div className="container">
              <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                Our QuickBooks Services
              </h2>
              <div className="grid md:grid-cols-2 gap-8">
                {qbServices.map((service, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="mb-4">{service.icon}</div>
                      <CardTitle>{service.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start space-x-2 text-sm">
                            <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                            <span className="text-muted-foreground">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>

          {/* Why Choose a ProAdvisor */}
          <section className="py-20">
            <div className="container max-w-4xl">
              <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
                Why Choose a QuickBooks ProAdvisor?
              </h2>
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Certified Expertise</CardTitle>
                    <CardDescription>
                      QuickBooks ProAdvisors have completed extensive training and certification through Intuit. We stay current with the latest features, best practices, and industry standards.
                    </CardDescription>
                  </CardHeader>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Local Knowledge</CardTitle>
                    <CardDescription>
                      We understand how Delaware businesses use QuickBooks and can tailor solutions to your specific needs, industry requirements, and local regulations.
                    </CardDescription>
                  </CardHeader>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Ongoing Support</CardTitle>
                    <CardDescription>
                      Beyond initial setup and training, we provide ongoing support as your business grows and your QuickBooks needs evolve.
                    </CardDescription>
                  </CardHeader>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Time & Cost Savings</CardTitle>
                    <CardDescription>
                      Proper QuickBooks setup and training from the start saves you countless hours of frustration and costly mistakes down the road.
                    </CardDescription>
                  </CardHeader>
                </Card>
              </div>
            </div>
          </section>

          {/* QuickBooks Versions */}
          <section className="py-20 bg-muted/30">
            <div className="container">
              <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                We Support All QuickBooks Versions
              </h2>
              <div className="grid md:grid-cols-3 gap-8">
                <Card>
                  <CardHeader>
                    <CardTitle>QuickBooks Desktop</CardTitle>
                    <CardDescription>
                      Pro, Premier, and Accountant editions. Advanced Desktop certification for complex inventory, job costing, and multi-user environments.
                    </CardDescription>
                  </CardHeader>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>QuickBooks Online</CardTitle>
                    <CardDescription>
                      Simple Start, Essentials, Plus, and Advanced. Cloud-based solutions for anywhere access and real-time collaboration.
                    </CardDescription>
                  </CardHeader>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>QuickBooks Enterprise</CardTitle>
                    <CardDescription>
                      Enterprise Solutions for larger businesses with advanced inventory, reporting, and user capacity requirements.
                    </CardDescription>
                  </CardHeader>
                </Card>
              </div>
            </div>
          </section>

          {/* Free Consultation CTA */}
          <section className="py-20">
            <div className="container">
              <Card className="bg-gradient-to-br from-primary/10 to-secondary/10 border-none">
                <CardContent className="p-12 text-center">
                  <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    Get Started with QuickBooks Today
                  </h2>
                  <p className="text-lg text-muted-foreground mb-2 max-w-2xl mx-auto">
                    <strong>Free one-hour consultation for all new clients</strong>
                  </p>
                  <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                    We'll review your current QuickBooks situation, discuss your needs, and provide recommendations tailored to your business.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button size="lg" asChild>
                      <Link href="/contact">Schedule Your Consultation</Link>
                    </Button>
                    <Button size="lg" variant="outline" asChild>
                      <a href="tel:6672830692">(667) 283-0692</a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Additional Services */}
          <section className="py-20 bg-primary text-primary-foreground">
            <div className="container text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Need More Than QuickBooks Help?
              </h2>
              <p className="text-xl mb-8 opacity-90">
                We also offer full-service bookkeeping, payroll processing, and tax preparation support
              </p>
              <Button size="lg" variant="secondary" asChild>
                <Link href="/services">View All Services</Link>
              </Button>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}

