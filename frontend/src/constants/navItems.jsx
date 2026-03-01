import {
   Plane,
   Hotel,
   Bus,
   Car,
   Train,
   Package,
   ImageIcon,
   Info,
   Phone,
} from 'lucide-react';

export const NAV_ITEMS = [
   { title: 'Hotels', href: '/hotels', icon: <Hotel className="h-full w-full" /> },
   { title: 'Cars', href: '/car-booking', icon: <Car className="h-full w-full" /> },
   { title: 'Packages', href: '/packages', icon: <Package className="h-full w-full" /> },
   { title: 'Flights', href: '/flight-booking', icon: <Plane className="h-full w-full" /> },
   { title: 'Trains', href: '/trains', icon: <Train className="h-full w-full" /> },
   { title: 'Bus', href: '/bus-booking', icon: <Bus className="h-full w-full" /> },
   { title: 'Gallery', href: '/gallery', icon: <ImageIcon className="h-full w-full" /> },
   { title: 'About Us', href: '/about-us', icon: <Info className="h-full w-full" /> },
   { title: 'Contact', href: '/contact-us', icon: <Phone className="h-full w-full" /> },
];
