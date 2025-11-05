import { BUSINESS_INFO, CERTIFICATIONS } from "@/const";
import { Link } from "wouter";
import { Phone, Mail, MapPin, Linkedin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-muted/50 border-t">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4">{BUSINESS_INFO.name}</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Professional virtual bookkeeping services for Delaware businesses since 1984.
            </p>
            <div className="flex items-center space-x-3">
              <a
                href={BUSINESS_INFO.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-muted-foreground hover:text-primary transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/quickbooks" className="text-muted-foreground hover:text-primary transition-colors">
                  QuickBooks Help
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="text-muted-foreground hover:text-primary transition-colors">
                  Reviews
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-2">
                <Phone className="h-4 w-4 mt-0.5 text-muted-foreground flex-shrink-0" />
                <a 
                  href={`tel:${BUSINESS_INFO.phoneRaw}`}
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  {BUSINESS_INFO.phone}
                </a>
              </li>
              <li className="flex items-start space-x-2">
                <Mail className="h-4 w-4 mt-0.5 text-muted-foreground flex-shrink-0" />
                <a 
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="text-muted-foreground hover:text-primary transition-colors break-all"
                >
                  {BUSINESS_INFO.email}
                </a>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 mt-0.5 text-muted-foreground flex-shrink-0" />
                <span className="text-muted-foreground">
                  {BUSINESS_INFO.address.full}
                </span>
              </li>
            </ul>
          </div>

          {/* Hours & Service Area */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Hours</h3>
            <p className="text-sm text-muted-foreground mb-2">
              {BUSINESS_INFO.hours.weekday}
            </p>
            <p className="text-sm text-muted-foreground mb-4">
              {BUSINESS_INFO.hours.weekend}
            </p>
            <h4 className="font-semibold text-sm mb-2">Service Area</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              {BUSINESS_INFO.serviceArea.map((area, index) => (
                <li key={index}>{area}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Certifications */}
        <div className="mt-8 pt-8 border-t">
          <div className="flex flex-wrap items-center justify-center gap-6">
            {CERTIFICATIONS.map((cert, index) => (
              <img
                key={index}
                src={cert.image}
                alt={cert.name}
                className="h-12 w-auto object-contain opacity-70 hover:opacity-100 transition-opacity"
                title={cert.name}
              />
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>
            © {currentYear} {BUSINESS_INFO.legalName}. All rights reserved.
          </p>
          <p className="mt-1">
            Intuit QuickBooks Certified ProAdvisor serving Newark, Wilmington, DE and the Delaware Valley
          </p>
        </div>
      </div>
    </footer>
  );
}

