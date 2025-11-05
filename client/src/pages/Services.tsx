import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import { CheckCircle2, FileText, Calculator, DollarSign, BarChart3, Building2 } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: <FileText className="h-12 w-12 text-primary" />,
      title: "Full-Service Bookkeeping",
      description: "All bookkeeping services performed to GAAP standards",
      features: [
        "Accounts Receivable (A/R) management",
        "Accounts Payable (A/P) processing",
        "AIA and Progressive billing",
        "Bank and credit card reconciliation",
        "Month-end closing with financial statements",
        "Virtual file cabinet—no paperwork storage needed"
      ]
    },
    {
      icon: <DollarSign className="h-12 w-12 text-primary" />,
      title: "Payroll Services",
      description: "Complete payroll processing and compliance",
      features: [
        "Multi-state payroll setup and processing",
        "Electronic filing of state and federal taxes",
        "Worker compensation audit support",
        "Compliance with changing tax regulations",
        "Direct deposit setup and management",
        "Payroll tax return preparation"
      ]
    },
    {
      icon: <Calculator className="h-12 w-12 text-primary" />,
      title: "QuickBooks Services",
      description: "Expert QuickBooks ProAdvisor support",
      features: [
        "QuickBooks setup and customization",
        "One-on-one training sessions",
        "Inventory and advanced inventory troubleshooting",
        "QuickBooks upgrades and data migration",
        "Ongoing support and maintenance",
        "Integration with other business software"
      ]
    },
    {
      icon: <BarChart3 className="h-12 w-12 text-primary" />,
      title: "Financial Reporting",
      description: "Clear insights into your business performance",
      features: [
        "Monthly financial statements",
        "Profit and loss reports",
        "Balance sheets",
        "Cash flow analysis",
        "Custom reports for your needs",
        "Financial insights and recommendations"
      ]
    },
    {
      icon: <FileText className="h-12 w-12 text-primary" />,
      title: "Tax Preparation Support",
      description: "Year-round support to keep you tax-ready",
      features: [
        "Organized financial records for your CPA",
        "Clean file delivery with all documentation",
        "Collaboration with your tax professional",
        "Electronic filing of receipts and statements",
        "Quarterly tax preparation support",
        "Year-end closing assistance"
      ]
    },
    {
      icon: <Building2 className="h-12 w-12 text-primary" />,
      title: "Business Formation & Setup",
      description: "Get your new business started right",
      features: [
        "New business formation guidance",
        "Chart of accounts setup",
        "Bookkeeping system implementation",
        "Process documentation and training",
        "Best practices consultation",
        "Ongoing support as you grow"
      ]
    }
  ];

  return (
    <>
      <SEOHead
        title="Bookkeeping Services | Bookkeeping Solutions of Delaware"
        description="Comprehensive bookkeeping services for Delaware businesses: virtual bookkeeping, QuickBooks setup, payroll processing, tax support, and financial reporting in Newark & Wilmington."
        keywords="bookkeeping services Delaware, QuickBooks setup Newark, payroll processing Delaware, virtual bookkeeping, financial reporting"
      />
      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-1">
          {/* Hero Section */}
          <section className="bg-gradient-to-br from-primary/10 to-secondary/10 py-16">
            <div className="container">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h1>
              <p className="text-xl text-muted-foreground max-w-2xl">
                Professional bookkeeping services tailored to your Delaware business needs
              </p>
            </div>
          </section>

          {/* Services Grid */}
          <section className="py-20">
            <div className="container">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Comprehensive Bookkeeping Solutions
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Every Delaware business deserves bookkeeping services that are accurate, timely, and designed around their unique needs
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {services.map((service, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="mb-4">{service.icon}</div>
                      <CardTitle>{service.title}</CardTitle>
                      <CardDescription>{service.description}</CardDescription>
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

          {/* Service Highlights */}
          <section className="py-20 bg-muted/30">
            <div className="container max-w-4xl">
              <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
                What Makes Our Services Different
              </h2>
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>GAAP Standards</CardTitle>
                    <CardDescription>
                      All bookkeeping services are performed to Generally Accepted Accounting Principles (GAAP) standards, ensuring accuracy and compliance
                    </CardDescription>
                  </CardHeader>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Virtual & Convenient</CardTitle>
                    <CardDescription>
                      All services performed remotely at your convenience. Serving Newark, Wilmington, the Delaware Valley, and nationwide
                    </CardDescription>
                  </CardHeader>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>CPA Collaboration</CardTitle>
                    <CardDescription>
                      We work with your accountant or CPA to deliver clean files and all necessary documents for tax preparation and filing
                    </CardDescription>
                  </CardHeader>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Free Consultation</CardTitle>
                    <CardDescription>
                      Every new client receives a complimentary one-hour consultation to review your bookkeeping needs and provide tailored recommendations
                    </CardDescription>
                  </CardHeader>
                </Card>
              </div>
            </div>
          </section>

          {/* QuickBooks CTA */}
          <section className="py-20">
            <div className="container">
              <Card className="bg-gradient-to-br from-primary/10 to-secondary/10 border-none">
                <CardContent className="p-12 text-center">
                  <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    Need QuickBooks Help?
                  </h2>
                  <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                    As Advanced Certified QuickBooks ProAdvisors, we provide expert setup, training, and support for QuickBooks Desktop, Online, and Enterprise
                  </p>
                  <Button size="lg" asChild>
                    <Link href="/quickbooks">Learn More About QuickBooks Services</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-20 bg-primary text-primary-foreground">
            <div className="container text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Get Started?
              </h2>
              <p className="text-xl mb-8 opacity-90">
                Contact us today for your free one-hour consultation
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="secondary" asChild>
                  <Link href="/contact">Schedule Consultation</Link>
                </Button>
                <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10" asChild>
                  <a href="tel:6672830692">(667) 283-0692</a>
                </Button>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}

