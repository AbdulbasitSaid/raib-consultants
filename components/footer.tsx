import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import Logo from "./ui/logo";
import RaibWordMark from "./ui/raib_word_mark";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Company Info */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <Logo className="h-16 w-auto  text-primary" />
              <RaibWordMark className="h-16 w-auto text-[#038c72]" />
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Transforming organisations through tailored learning and
              development solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/about"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/how-we-work"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  How We Work
                </Link>
              </li>
              <li>
                <Link
                  href="/impact"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Our Impact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider">
              Services
            </h4>
            <ul className="space-y-2">
              <li className="text-sm text-muted-foreground">
                Training Programs
              </li>
              <li className="text-sm text-muted-foreground">
                Capacity Building
              </li>
              <li className="text-sm text-muted-foreground">
                Organizational Development
              </li>
              <li className="text-sm text-muted-foreground">
                Technical Assistance
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <Mail size={16} className="mt-0.5 flex-shrink-0 text-primary" />
                <span>info@raibconsultants.com</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <Phone
                  size={16}
                  className="mt-0.5 flex-shrink-0 text-primary"
                />
                <span>+234 XXX XXX XXXX</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin
                  size={16}
                  className="mt-0.5 flex-shrink-0 text-primary"
                />
                <span>Abuja, Nigeria</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border">
          <p className="text-sm text-center text-muted-foreground">
            © {new Date().getFullYear()} RAIB Consultants Et'el Nig. Ltd. All
            rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
