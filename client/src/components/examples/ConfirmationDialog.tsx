import { useState } from 'react';
import ConfirmationDialog from '../ConfirmationDialog';
import { Button } from '@/components/ui/button';

export default function ConfirmationDialogExample() {
  const [open, setOpen] = useState(false);

  const mockBooking = {
    checkIn: '2025-11-15',
    checkOut: '2025-11-18',
    guests: '2',
    roomType: 'deluxe',
  };

  return (
    <div className="p-6">
      <Button onClick={() => setOpen(true)}>Show Confirmation</Button>
      <ConfirmationDialog
        open={open}
        onOpenChange={setOpen}
        booking={mockBooking}
      />
    </div>
  );
}
