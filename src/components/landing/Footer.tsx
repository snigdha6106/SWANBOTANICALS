import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="mt-16 bg-secondary/30 border-t">
      <div className="container py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <h3 className="font-display text-xl font-bold text-primary mb-2">Swan Botanicals</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Crafting confidence through botanical beauty, gentle care, and nature's finest ingredients.
              </p>
            </div>
            
            {/* Contact Information */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4 text-primary" />
                <a href="mailto:contact@swanbotanicals.co" className="text-muted-foreground hover:text-primary transition-colors">
                  contact@swanbotanicals.co
                </a>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4 text-primary" />
                <a href="tel:+917845293670" className="text-muted-foreground hover:text-primary transition-colors">
                  +91-7845293670
                </a>
              </div>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Company</h4>
            <nav className="space-y-2">
              <Link to="/about" className="block text-sm text-muted-foreground hover:text-primary transition-colors">About Us</Link>
              <Link to="/contact" className="block text-sm text-muted-foreground hover:text-primary transition-colors">Contact Us</Link>
              <Link to="/journal" className="block text-sm text-muted-foreground hover:text-primary transition-colors">Blog</Link>
            </nav>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Services</h4>
            <nav className="space-y-2">
              <Link to="/products" className="block text-sm text-muted-foreground hover:text-primary transition-colors">Products</Link>
              <Link to="/botanical-garden" className="block text-sm text-muted-foreground hover:text-primary transition-colors">Botanical Garden</Link>
              <Link to="/quiz" className="block text-sm text-muted-foreground hover:text-primary transition-colors">Hair Quiz</Link>
            </nav>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Legal</h4>
            <nav className="space-y-2">
              <Link to="/privacy" className="block text-sm text-muted-foreground hover:text-primary transition-colors">Privacy Policy</Link>
              <Link to="/refund" className="block text-sm text-muted-foreground hover:text-primary transition-colors">Refund Policy</Link>
              <Link to="/shipping" className="block text-sm text-muted-foreground hover:text-primary transition-colors">Shipping & Returns</Link>
              <Link to="/terms" className="block text-sm text-muted-foreground hover:text-primary transition-colors">Terms & Conditions</Link>
            </nav>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} The House of Swan. All rights reserved.
            </p>
            
            {/* Additional Links */}
            <div className="flex items-center gap-6 text-sm">
              <Link to="/trust" className="text-muted-foreground hover:text-primary transition-colors">Trust & Safety</Link>
              <Link to="/orders" className="text-muted-foreground hover:text-primary transition-colors">Order Status</Link>
              <Link to="/cart" className="text-muted-foreground hover:text-primary transition-colors">Cart</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
