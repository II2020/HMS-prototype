import { useModal } from '@/contexts/ModalContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Plus, Edit, Building2, Utensils, Car } from 'lucide-react';

const mockServices = [
  { id: '1', name: 'Grand Ballroom', type: 'Hall', capacity: 200, price: 1500, status: 'available' },
  { id: '2', name: 'Conference Room A', type: 'Hall', capacity: 50, price: 500, status: 'booked' },
  { id: '3', name: 'Airport Transfer', type: 'Transport', capacity: 4, price: 80, status: 'available' },
  { id: '4', name: 'Spa Package', type: 'Wellness', capacity: 2, price: 150, status: 'available' },
  { id: '5', name: 'Restaurant Reservation', type: 'Dining', capacity: 10, price: 0, status: 'available' },
];

const mockBookings = [
  { id: '1', service: 'Grand Ballroom', guest: 'John Smith', date: '2024-01-20', time: '18:00', status: 'confirmed' },
  { id: '2', service: 'Conference Room A', guest: 'Sarah Johnson', date: '2024-01-18', time: '14:00', status: 'completed' },
  { id: '3', service: 'Airport Transfer', guest: 'Michael Brown', date: '2024-01-22', time: '10:00', status: 'pending' },
];

export default function ServicesPage() {
  const { openModal } = useModal();
  const getStatusBadge = (status: string) => {
    const variants: Record<string, string> = {
      available: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      booked: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
      confirmed: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      completed: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200',
      pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    };
    return <Badge className={variants[status]} variant="secondary">{status}</Badge>;
  };

  const getServiceIcon = (type: string) => {
    if (type === 'Hall') return <Building2 className="h-4 w-4" />;
    if (type === 'Dining') return <Utensils className="h-4 w-4" />;
    if (type === 'Transport') return <Car className="h-4 w-4" />;
    return <Building2 className="h-4 w-4" />;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Additional Services</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Manage hall bookings and other services
          </p>
        </div>
        <Button
          onClick={() => openModal('addService')}
          className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700"
        >
          <Plus className="mr-2 h-4 w-4" />
          Add Service
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Services</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{mockServices.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">Available</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{mockServices.filter(s => s.status === 'available').length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">Active Bookings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{mockBookings.filter(b => b.status !== 'completed').length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-600">$2,230</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Available Services</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Service Name</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Capacity</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockServices.map((service) => (
                  <TableRow key={service.id}>
                    <TableCell className="font-medium">{service.name}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {getServiceIcon(service.type)}
                        <Badge variant="outline">{service.type}</Badge>
                      </div>
                    </TableCell>
                    <TableCell>{service.capacity} {service.type === 'Hall' ? 'people' : 'guests'}</TableCell>
                    <TableCell className="font-medium">{service.price > 0 ? `$${service.price}` : 'Free'}</TableCell>
                    <TableCell>{getStatusBadge(service.status)}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Recent Bookings</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Service</TableHead>
                  <TableHead>Guest</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockBookings.map((booking) => (
                  <TableRow key={booking.id}>
                    <TableCell className="font-medium">{booking.service}</TableCell>
                    <TableCell>{booking.guest}</TableCell>
                    <TableCell>{booking.date}</TableCell>
                    <TableCell>{booking.time}</TableCell>
                    <TableCell>{getStatusBadge(booking.status)}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}