import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar, Users, Home } from "lucide-react";

interface BookingFormProps {
  onBookingSubmit: (booking: BookingData) => void;
}

export interface BookingData {
  checkIn: string;
  checkOut: string;
  guests: string;
  roomType: string;
}

export default function BookingForm({ onBookingSubmit }: BookingFormProps) {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("1");
  const [roomType, setRoomType] = useState("");
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validateForm = (): boolean => {
    const newErrors: { [key: string]: string } = {};

    if (!checkIn) {
      newErrors.checkIn = "Check-in date is required";
    }

    if (!checkOut) {
      newErrors.checkOut = "Check-out date is required";
    }

    if (checkIn && checkOut && new Date(checkOut) <= new Date(checkIn)) {
      newErrors.checkOut = "Check-out date must be after check-in date";
    }

    if (!roomType) {
      newErrors.roomType = "Please select a room type";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      onBookingSubmit({ checkIn, checkOut, guests, roomType });
      setCheckIn("");
      setCheckOut("");
      setGuests("1");
      setRoomType("");
      setErrors({});
    }
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <Card className="p-6 md:p-8" data-testid="card-booking-form">
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-2" data-testid="text-form-title">Book Your Stay</h2>
        <p className="text-sm text-muted-foreground" data-testid="text-form-subtitle">
          Fill in your details to reserve your perfect room
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="check-in" className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              Check-in Date
            </Label>
            <Input
              id="check-in"
              type="date"
              min={today}
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className={errors.checkIn ? "border-destructive" : ""}
              data-testid="input-check-in"
            />
            {errors.checkIn && (
              <p className="text-sm text-destructive" data-testid="error-check-in">
                {errors.checkIn}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="check-out" className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              Check-out Date
            </Label>
            <Input
              id="check-out"
              type="date"
              min={checkIn || today}
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className={errors.checkOut ? "border-destructive" : ""}
              data-testid="input-check-out"
            />
            {errors.checkOut && (
              <p className="text-sm text-destructive" data-testid="error-check-out">
                {errors.checkOut}
              </p>
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="guests" className="flex items-center gap-2">
              <Users className="h-4 w-4 text-muted-foreground" />
              Number of Guests
            </Label>
            <Select value={guests} onValueChange={setGuests}>
              <SelectTrigger id="guests" data-testid="select-guests-trigger">
                <SelectValue placeholder="Select guests" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1" data-testid="select-guests-1">1 Guest</SelectItem>
                <SelectItem value="2" data-testid="select-guests-2">2 Guests</SelectItem>
                <SelectItem value="3" data-testid="select-guests-3">3 Guests</SelectItem>
                <SelectItem value="4" data-testid="select-guests-4">4 Guests</SelectItem>
                <SelectItem value="5" data-testid="select-guests-5">5+ Guests</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="room-type" className="flex items-center gap-2">
              <Home className="h-4 w-4 text-muted-foreground" />
              Room Type
            </Label>
            <Select value={roomType} onValueChange={setRoomType}>
              <SelectTrigger
                id="room-type"
                className={errors.roomType ? "border-destructive" : ""}
                data-testid="select-room-type-trigger"
              >
                <SelectValue placeholder="Select room type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="standard" data-testid="select-room-standard">Standard Room</SelectItem>
                <SelectItem value="deluxe" data-testid="select-room-deluxe">Deluxe Room</SelectItem>
                <SelectItem value="suite" data-testid="select-room-suite">Executive Suite</SelectItem>
              </SelectContent>
            </Select>
            {errors.roomType && (
              <p className="text-sm text-destructive" data-testid="error-room-type">
                {errors.roomType}
              </p>
            )}
          </div>
        </div>

        <Button type="submit" className="w-full" size="lg" data-testid="button-book-now">
          Book Now
        </Button>
      </form>
    </Card>
  );
}
