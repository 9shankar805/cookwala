import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X, MapPin, Phone, MessageCircle } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">

      
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center">
            <span className="text-2xl font-bold text-orange-600">Cookwala</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-orange-600 transition-colors">
              Home
            </Link>
            <Link href="/menu" className="text-gray-700 hover:text-orange-600 transition-colors">
              Menu
            </Link>
            <Link href="/services" className="text-gray-700 hover:text-orange-600 transition-colors">
              Services
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-orange-600 transition-colors">
              About
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-orange-600 transition-colors">
              Contact
            </Link>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-gray-700 hover:text-orange-600"
              onClick={() => window.open('https://wa.me/919876543210?text=Hi, I need help with booking', '_blank')}
            >
              <MessageCircle className="h-5 w-5" />
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-gray-700 hover:text-orange-600"
              onClick={() => window.open('tel:+919876543210', '_self')}
            >
              <Phone className="h-5 w-5" />
            </Button>
            <Button className="bg-orange-600 hover:bg-orange-700 text-white">
              Book Now
            </Button>
          </div>

          <div className="md:hidden flex items-center space-x-2">
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-gray-700 hover:text-orange-600"
              onClick={() => window.open('https://wa.me/919876543210?text=Hi, I need help with booking', '_blank')}
            >
              <MessageCircle className="h-5 w-5" />
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-gray-700 hover:text-orange-600"
              onClick={() => window.open('tel:+919876543210', '_self')}
            >
              <Phone className="h-5 w-5" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden border-t">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link href="/" className="block px-3 py-2 text-gray-700" onClick={() => setIsMobileMenuOpen(false)}>
                Home
              </Link>
              <Link href="/menu" className="block px-3 py-2 text-gray-700" onClick={() => setIsMobileMenuOpen(false)}>
                Menu
              </Link>
              <Link href="/services" className="block px-3 py-2 text-gray-700" onClick={() => setIsMobileMenuOpen(false)}>
                Services
              </Link>
              <Link href="/about" className="block px-3 py-2 text-gray-700" onClick={() => setIsMobileMenuOpen(false)}>
                About
              </Link>
              <Link href="/contact" className="block px-3 py-2 text-gray-700" onClick={() => setIsMobileMenuOpen(false)}>
                Contact
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
