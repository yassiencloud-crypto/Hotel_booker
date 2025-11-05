import { useState } from "react";
import Header from "@/components/Header";
import BookingForm, { type BookingData } from "@/components/BookingForm";
import RoomCard from "@/components/RoomCard";
import ConfirmationDialog from "@/components/ConfirmationDialog";
import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/Luxury_hotel_exterior_golden_hour_3ec2572f.png";
import standardRoomImage from "@assets/generated_images/Standard_hotel_room_interior_3240292d.png";
import deluxeRoomImage from "@assets/generated_images/Deluxe_hotel_room_interior_53f1ae67.png";
import suiteRoomImage from "@assets/generated_images/Luxury_hotel_suite_interior_5ab0bd95.png";
import { Mail, MapPin, Phone } from "lucide-react";

export default function Home() {
  const [confirmationOpen, setConfirmationOpen] = useState(false);
  const [currentBooking, setCurrentBooking] = useState<BookingData | null>(null);

  const handleBookingSubmit = (booking: BookingData) => {
    console.log("Booking submitted:", booking);
    setCurrentBooking(booking);
    setConfirmationOpen(true);
  };

  const handleRoomSelect = (roomType: string) => {
    console.log("Room selected:", roomType);
    const bookingSection = document.getElementById("booking");
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
      >
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Grand Haven Hotel"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />
        </div>

        <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6" data-testid="text-hero-title">
            Welcome to Grand Haven Hotel
          </h1>
          <p className="text-lg sm:text-xl text-white/90 mb-8 max-w-2xl mx-auto" data-testid="text-hero-subtitle">
            Experience luxury and comfort in the heart of the city. Your perfect stay awaits.
          </p>
          <Button
            size="lg"
            onClick={() => {
              const bookingSection = document.getElementById("booking");
              if (bookingSection) {
                bookingSection.scrollIntoView({ behavior: "smooth" });
              }
            }}
            className="bg-primary/90 backdrop-blur-sm hover:bg-primary border border-primary-border"
            data-testid="button-check-availability"
          >
            Check Availability
          </Button>
        </div>
      </section>

      <section id="rooms" className="py-16 sm:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" data-testid="text-rooms-title">
              Our Rooms
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto" data-testid="text-rooms-subtitle">
              Choose from our selection of beautifully designed rooms, each crafted for your comfort
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <RoomCard
              title="Standard Room"
              price={129}
              image={standardRoomImage}
              capacity="2 guests"
              features={["Free Wi-Fi", "Smart TV", "Air Conditioning"]}
              onSelect={() => handleRoomSelect("standard")}
            />
            <RoomCard
              title="Deluxe Room"
              price={199}
              image={deluxeRoomImage}
              capacity="3 guests"
              features={["Free Wi-Fi", "Smart TV", "Air Conditioning", "Mini Bar"]}
              onSelect={() => handleRoomSelect("deluxe")}
            />
            <RoomCard
              title="Executive Suite"
              price={349}
              image={suiteRoomImage}
              capacity="4 guests"
              features={["Free Wi-Fi", "Smart TV", "Air Conditioning", "Mini Bar"]}
              onSelect={() => handleRoomSelect("suite")}
            />
          </div>
        </div>
      </section>

      <section id="booking" className="py-16 sm:py-24 bg-muted/30">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <BookingForm onBookingSubmit={handleBookingSubmit} />
        </div>
      </section>

      <section id="contact" className="py-16 sm:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" data-testid="text-contact-title">
              Contact Us
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto" data-testid="text-contact-subtitle">
              Have questions? We're here to help make your stay unforgettable
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
                <Phone className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Phone</h3>
              <p className="text-sm text-muted-foreground" data-testid="text-phone">
                +1 (555) 123-4567
              </p>
            </div>

            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
                <Mail className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Email</h3>
              <p className="text-sm text-muted-foreground" data-testid="text-email">
                info@grandhaven.com
              </p>
            </div>

            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Address</h3>
              <p className="text-sm text-muted-foreground" data-testid="text-address">
                123 Harbor Drive<br />Downtown, CA 90210
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-card border-t py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm text-muted-foreground" data-testid="text-copyright">
            © 2025 Grand Haven Hotel. All rights reserved.
          </p>
        </div>
      </footer>

      <ConfirmationDialog
        open={confirmationOpen}
        onOpenChange={setConfirmationOpen}
        booking={currentBooking}
      />
    </div>
  );
}
