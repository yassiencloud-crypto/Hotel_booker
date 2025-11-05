import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CheckCircle, Calendar, Users, Home } from "lucide-react";
import type { BookingData } from "./BookingForm";

interface ConfirmationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  booking: BookingData | null;
}

export default function ConfirmationDialog({
  open,
  onOpenChange,
  booking,
}: ConfirmationDialogProps) {
  if (!booking) return null;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getRoomName = (roomType: string) => {
    const names: { [key: string]: string } = {
      standard: "Standard Room",
      deluxe: "Deluxe Room",
      suite: "Executive Suite",
    };
    return names[roomType] || roomType;
  };

  const calculateNights = () => {
    const checkIn = new Date(booking.checkIn);
    const checkOut = new Date(booking.checkOut);
    const diffTime = Math.abs(checkOut.getTime() - checkIn.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md" data-testid="dialog-confirmation">
        <DialogHeader>
          <div className="flex items-center justify-center mb-4">
            <div className="rounded-full bg-primary/10 p-3">
              <CheckCircle className="h-8 w-8 text-primary" data-testid="icon-success" />
            </div>
          </div>
          <DialogTitle className="text-center text-2xl" data-testid="text-confirmation-title">
            Booking Confirmed!
          </DialogTitle>
          <DialogDescription className="text-center" data-testid="text-confirmation-description">
            Your reservation has been successfully submitted
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
            <Home className="h-5 w-5 text-muted-foreground mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium">Room Type</p>
              <p className="text-sm text-muted-foreground" data-testid="text-room-type">
                {getRoomName(booking.roomType)}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
            <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium">Check-in</p>
              <p className="text-sm text-muted-foreground" data-testid="text-check-in">
                {formatDate(booking.checkIn)}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
            <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium">Check-out</p>
              <p className="text-sm text-muted-foreground" data-testid="text-check-out">
                {formatDate(booking.checkOut)}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
            <Users className="h-5 w-5 text-muted-foreground mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium">Guests & Duration</p>
              <p className="text-sm text-muted-foreground" data-testid="text-guests-nights">
                {booking.guests} {parseInt(booking.guests) === 1 ? "Guest" : "Guests"} • {calculateNights()}{" "}
                {calculateNights() === 1 ? "Night" : "Nights"}
              </p>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button
            onClick={() => onOpenChange(false)}
            className="w-full"
            data-testid="button-close-confirmation"
          >
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
