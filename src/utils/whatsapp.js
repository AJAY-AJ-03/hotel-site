const WHATSAPP_NUMBER = '9361368600';

export const getGeneralBookingUrl = () => {
  const text = `Hello Hotel Nippon Palace,

I would like to inquire about room availability and booking.

Please let me know what options are available for my stay.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
};

export const getSearchBookingUrl = (roomType, checkIn, checkOut, guests) => {
  const text = `Hello Hotel Nippon Palace,

I would like to inquire about room availability and booking.

Room Type: ${roomType}
Guests: ${guests}
Check-in Date: ${checkIn || '(Not selected)'}
Check-out Date: ${checkOut || '(Not selected)'}

Please confirm availability and booking details.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
};

export const getRoomCheckAvailabilityUrl = (roomName) => {
  const text = `Hello Hotel Nippon Palace,

I would like to check availability for the following room:

Room Type: ${roomName}
Dates: (Not selected / optional)

Please let me know available dates and pricing.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
};

export const getRoomBookNowUrl = (roomName, price, guests) => {
  const text = `Hello Hotel Nippon Palace,

I would like to book the following room:

Room Type: ${roomName}
Price: ${price}
Guests: ${guests}

Please confirm availability and proceed with booking.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
};
