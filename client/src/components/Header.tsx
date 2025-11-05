import { Hotel, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <Hotel className="h-6 w-6 text-primary" data-testid="icon-logo" />
            <span className="text-xl font-bold" data-testid="text-hotel-name">Grand Haven Hotel</span>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            <button
              onClick={() => scrollToSection("home")}
              className="text-sm font-medium hover-elevate px-3 py-2 rounded-md transition-colors"
              data-testid="link-home"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("rooms")}
              className="text-sm font-medium hover-elevate px-3 py-2 rounded-md transition-colors"
              data-testid="link-rooms"
            >
              Rooms
            </button>
            <button
              onClick={() => scrollToSection("booking")}
              className="text-sm font-medium hover-elevate px-3 py-2 rounded-md transition-colors"
              data-testid="link-booking"
            >
              Book Now
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-sm font-medium hover-elevate px-3 py-2 rounded-md transition-colors"
              data-testid="link-contact"
            >
              Contact
            </button>
          </nav>

          <Button
            size="icon"
            variant="ghost"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu-toggle"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t bg-background" data-testid="mobile-menu">
          <nav className="px-4 py-4 space-y-2">
            <button
              onClick={() => scrollToSection("home")}
              className="block w-full text-left px-3 py-2 rounded-md hover-elevate text-sm font-medium"
              data-testid="link-mobile-home"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("rooms")}
              className="block w-full text-left px-3 py-2 rounded-md hover-elevate text-sm font-medium"
              data-testid="link-mobile-rooms"
            >
              Rooms
            </button>
            <button
              onClick={() => scrollToSection("booking")}
              className="block w-full text-left px-3 py-2 rounded-md hover-elevate text-sm font-medium"
              data-testid="link-mobile-booking"
            >
              Book Now
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="block w-full text-left px-3 py-2 rounded-md hover-elevate text-sm font-medium"
              data-testid="link-mobile-contact"
            >
              Contact
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
