import RoomCard from '../RoomCard';

export default function RoomCardExample() {
  const handleSelect = () => {
    console.log('Room selected');
  };

  return (
    <div className="grid md:grid-cols-3 gap-6 p-6">
      <RoomCard
        title="Standard Room"
        price={129}
        image="https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80"
        capacity="2 guests"
        features={["Free Wi-Fi", "Smart TV", "Air Conditioning"]}
        onSelect={handleSelect}
      />
      <RoomCard
        title="Deluxe Room"
        price={199}
        image="https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80"
        capacity="3 guests"
        features={["Free Wi-Fi", "Smart TV", "Air Conditioning", "Mini Bar"]}
        onSelect={handleSelect}
      />
      <RoomCard
        title="Executive Suite"
        price={349}
        image="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80"
        capacity="4 guests"
        features={["Free Wi-Fi", "Smart TV", "Air Conditioning", "Mini Bar"]}
        onSelect={handleSelect}
      />
    </div>
  );
}
