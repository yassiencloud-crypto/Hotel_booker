import BookingForm from '../BookingForm';

export default function BookingFormExample() {
  const handleBooking = (booking: any) => {
    console.log('Booking submitted:', booking);
  };

  return <BookingForm onBookingSubmit={handleBooking} />;
}
