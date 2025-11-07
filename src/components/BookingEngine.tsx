import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar as CalendarIcon, Users, Bed, Wifi, Tv, Wind, Coffee, Check, Star } from 'lucide-react';
import { format } from 'date-fns';
import { useToast } from '@/components/ui/use-toast';

const mockRooms = [
  {
    id: '1',
    name: 'Deluxe Room',
    type: 'Deluxe',
    price: 150,
    capacity: 2,
    size: '35 m²',
    beds: '1 King Bed',
    view: 'City View',
    amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Safe'],
    images: ['https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80'],
    available: 5,
    rating: 4.5,
  },
  {
    id: '2',
    name: 'Executive Suite',
    type: 'Suite',
    price: 300,
    capacity: 4,
    size: '65 m²',
    beds: '1 King Bed + Sofa Bed',
    view: 'Ocean View',
    amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Safe', 'Balcony', 'Jacuzzi'],
    images: ['https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80'],
    available: 3,
    rating: 4.8,
  },
  {
    id: '3',
    name: 'Standard Room',
    type: 'Standard',
    price: 100,
    capacity: 2,
    size: '28 m²',
    beds: '2 Twin Beds',
    view: 'Garden View',
    amenities: ['WiFi', 'TV', 'AC'],
    images: ['https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80'],
    available: 8,
    rating: 4.2,
  },
  {
    id: '4',
    name: 'Presidential Suite',
    type: 'Suite',
    price: 500,
    capacity: 6,
    size: '120 m²',
    beds: '2 King Beds + Living Room',
    view: 'Panoramic Ocean View',
    amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Safe', 'Balcony', 'Jacuzzi', 'Kitchen', 'Butler Service'],
    images: ['https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80'],
    available: 1,
    rating: 5.0,
  },
];

export default function BookingEngine() {
  const [checkIn, setCheckIn] = useState<Date>();
  const [checkOut, setCheckOut] = useState<Date>();
  const [adults, setAdults] = useState('2');
  const [children, setChildren] = useState('0');
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null);
  const [step, setStep] = useState(1);
  const { toast } = useToast();

  const getAmenityIcon = (amenity: string) => {
    if (amenity === 'WiFi') return <Wifi className="h-4 w-4" />;
    if (amenity === 'TV') return <Tv className="h-4 w-4" />;
    if (amenity === 'AC') return <Wind className="h-4 w-4" />;
    return <Check className="h-4 w-4" />;
  };

  const calculateNights = () => {
    if (!checkIn || !checkOut) return 0;
    const diff = checkOut.getTime() - checkIn.getTime();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  };

  const calculateTotal = (roomPrice: number) => {
    const nights = calculateNights();
    return nights * roomPrice;
  };

  const handleBooking = () => {
    toast({
      title: 'Booking Confirmed!',
      description: 'Your reservation has been successfully created.',
    });
    setStep(1);
    setSelectedRoom(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Room Booking Engine</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Search and book available rooms
        </p>
      </div>

      {/* Progress Steps */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            {[
              { num: 1, label: 'Search' },
              { num: 2, label: 'Select Room' },
              { num: 3, label: 'Guest Details' },
              { num: 4, label: 'Confirmation' },
            ].map((s, idx) => (
              <div key={s.num} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                      step >= s.num
                        ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white'
                        : 'bg-gray-200 text-gray-600'
                    }`}
                  >
                    {s.num}
                  </div>
                  <span className="text-xs mt-2">{s.label}</span>
                </div>
                {idx < 3 && (
                  <div
                    className={`w-24 h-1 mx-2 ${
                      step > s.num ? 'bg-emerald-600' : 'bg-gray-200'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Tabs value={step.toString()} className="space-y-4">
        {/* Step 1: Search */}
        <TabsContent value="1">
          <Card>
            <CardHeader>
              <CardTitle>Search Available Rooms</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <Label>Check-in Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="w-full justify-start">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {checkIn ? format(checkIn, 'PPP') : 'Select date'}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar mode="single" selected={checkIn} onSelect={setCheckIn} />
                    </PopoverContent>
                  </Popover>
                </div>
                <div className="space-y-2">
                  <Label>Check-out Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="w-full justify-start">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {checkOut ? format(checkOut, 'PPP') : 'Select date'}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar mode="single" selected={checkOut} onSelect={setCheckOut} />
                    </PopoverContent>
                  </Popover>
                </div>
                <div className="space-y-2">
                  <Label>Adults</Label>
                  <Select value={adults} onValueChange={setAdults}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {[1, 2, 3, 4, 5, 6].map((n) => (
                        <SelectItem key={n} value={n.toString()}>
                          {n} {n === 1 ? 'Adult' : 'Adults'}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Children</Label>
                  <Select value={children} onValueChange={setChildren}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {[0, 1, 2, 3, 4].map((n) => (
                        <SelectItem key={n} value={n.toString()}>
                          {n} {n === 1 ? 'Child' : 'Children'}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button
                className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700"
                onClick={() => setStep(2)}
                disabled={!checkIn || !checkOut}
              >
                Search Rooms
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Step 2: Select Room */}
        <TabsContent value="2">
          <div className="space-y-4">
            {checkIn && checkOut && (
              <Card className="bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-gray-800 dark:to-gray-700">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Check-in</p>
                        <p className="font-bold">{format(checkIn, 'MMM dd, yyyy')}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Check-out</p>
                        <p className="font-bold">{format(checkOut, 'MMM dd, yyyy')}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Nights</p>
                        <p className="font-bold">{calculateNights()}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Guests</p>
                        <p className="font-bold">
                          {adults} Adults, {children} Children
                        </p>
                      </div>
                    </div>
                    <Button variant="outline" onClick={() => setStep(1)}>
                      Modify Search
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {mockRooms.map((room) => (
                <Card
                  key={room.id}
                  className={`cursor-pointer transition-all ${
                    selectedRoom === room.id ? 'ring-2 ring-emerald-600' : ''
                  }`}
                  onClick={() => setSelectedRoom(room.id)}
                >
                  <div className="relative">
                    <img
                      src={room.images[0]}
                      alt={room.name}
                      className="w-full h-48 object-cover rounded-t-lg"
                    />
                    <Badge className="absolute top-2 right-2 bg-white text-gray-900">
                      {room.available} Available
                    </Badge>
                  </div>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-xl">{room.name}</CardTitle>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="outline">{room.type}</Badge>
                          <div className="flex items-center">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm ml-1">{room.rating}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-emerald-600">${room.price}</p>
                        <p className="text-xs text-gray-500">per night</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-gray-400" />
                        <span>Up to {room.capacity} guests</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Bed className="h-4 w-4 text-gray-400" />
                        <span>{room.beds}</span>
                      </div>
                      <div className="text-gray-600">{room.size}</div>
                      <div className="text-gray-600">{room.view}</div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {room.amenities.slice(0, 5).map((amenity) => (
                        <Badge key={amenity} variant="secondary" className="text-xs">
                          {getAmenityIcon(amenity)}
                          <span className="ml-1">{amenity}</span>
                        </Badge>
                      ))}
                      {room.amenities.length > 5 && (
                        <Badge variant="secondary" className="text-xs">
                          +{room.amenities.length - 5} more
                        </Badge>
                      )}
                    </div>
                    {calculateNights() > 0 && (
                      <div className="pt-3 border-t">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">
                            {calculateNights()} nights × ${room.price}
                          </span>
                          <span className="text-lg font-bold text-emerald-600">
                            ${calculateTotal(room.price)}
                          </span>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="flex justify-between">
              <Button variant="outline" onClick={() => setStep(1)}>
                Back
              </Button>
              <Button
                className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700"
                onClick={() => setStep(3)}
                disabled={!selectedRoom}
              >
                Continue to Guest Details
              </Button>
            </div>
          </div>
        </TabsContent>

        {/* Step 3: Guest Details */}
        <TabsContent value="3">
          <Card>
            <CardHeader>
              <CardTitle>Guest Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name *</Label>
                  <Input id="firstName" placeholder="John" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name *</Label>
                  <Input id="lastName" placeholder="Smith" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input id="email" type="email" placeholder="john@example.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone *</Label>
                  <Input id="phone" placeholder="+1-555-0100" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="country">Country *</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select country" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="us">United States</SelectItem>
                      <SelectItem value="uk">United Kingdom</SelectItem>
                      <SelectItem value="ca">Canada</SelectItem>
                      <SelectItem value="au">Australia</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="idNumber">ID/Passport Number</Label>
                  <Input id="idNumber" placeholder="ABC123456" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="specialRequests">Special Requests</Label>
                <Input
                  id="specialRequests"
                  placeholder="Any special requirements or requests..."
                />
              </div>
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setStep(2)}>
                  Back
                </Button>
                <Button
                  className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700"
                  onClick={() => setStep(4)}
                >
                  Review Booking
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Step 4: Confirmation */}
        <TabsContent value="4">
          <Card>
            <CardHeader>
              <CardTitle>Booking Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {selectedRoom && checkIn && checkOut && (
                <>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Room Type</span>
                      <span className="font-medium">
                        {mockRooms.find((r) => r.id === selectedRoom)?.name}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Check-in</span>
                      <span className="font-medium">{format(checkIn, 'PPP')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Check-out</span>
                      <span className="font-medium">{format(checkOut, 'PPP')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Number of Nights</span>
                      <span className="font-medium">{calculateNights()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Guests</span>
                      <span className="font-medium">
                        {adults} Adults, {children} Children
                      </span>
                    </div>
                  </div>

                  <div className="border-t pt-4 space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Room Rate</span>
                      <span>
                        ${mockRooms.find((r) => r.id === selectedRoom)?.price} × {calculateNights()}{' '}
                        nights
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Subtotal</span>
                      <span>
                        $
                        {calculateTotal(
                          mockRooms.find((r) => r.id === selectedRoom)?.price || 0
                        )}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Tax (15%)</span>
                      <span>
                        $
                        {(
                          calculateTotal(
                            mockRooms.find((r) => r.id === selectedRoom)?.price || 0
                          ) * 0.15
                        ).toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between text-xl font-bold pt-2 border-t">
                      <span>Total Amount</span>
                      <span className="text-emerald-600">
                        $
                        {(
                          calculateTotal(
                            mockRooms.find((r) => r.id === selectedRoom)?.price || 0
                          ) * 1.15
                        ).toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <Button variant="outline" onClick={() => setStep(3)}>
                      Back
                    </Button>
                    <Button
                      className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700"
                      onClick={handleBooking}
                    >
                      Confirm Booking
                    </Button>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
