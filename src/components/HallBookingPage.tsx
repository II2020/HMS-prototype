import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Search, Plus, Edit, Trash2, Users, Calendar } from 'lucide-react';

const mockHallBookings = [
  { id: 'HB-001', hallName: 'Grand Ballroom', date: '2024-02-15', capacity: 500, bookedBy: 'John Smith', status: 'Confirmed' },
  { id: 'HB-002', hallName: 'Conference Room A', date: '2024-02-20', capacity: 100, bookedBy: 'Sarah Johnson', status: 'Pending' },
  { id: 'HB-003', hallName: 'Banquet Hall', date: '2024-02-25', capacity: 300, bookedBy: 'Michael Brown', status: 'Confirmed' },
  { id: 'HB-004', hallName: 'Meeting Room', date: '2024-03-01', capacity: 50, bookedBy: 'Emily Davis', status: 'Cancelled' },
];

export default function HallBookingPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredBookings = mockHallBookings.filter(hb =>
    hb.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    hb.hallName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusBadge = (status: string) => {
    const variants: Record<string, string> = {
      Confirmed: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      Pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
      Cancelled: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
    };
    return <Badge className={variants[status]} variant="secondary">{status}</Badge>;
  };

  const stats = [
    { label: 'Total Bookings', value: mockHallBookings.length, color: 'text-blue-600' },
    { label: 'Confirmed', value: mockHallBookings.filter(hb => hb.status === 'Confirmed').length, color: 'text-green-600' },
    { label: 'Pending', value: mockHallBookings.filter(hb => hb.status === 'Pending').length, color: 'text-yellow-600' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Hall Bookings</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Manage event hall and banquet bookings
          </p>
        </div>
        <Button className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700">
          <Plus className="mr-2 h-4 w-4" />
          New Hall Booking
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">
                {stat.label}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>All Hall Bookings</CardTitle>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search bookings..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Booking ID</TableHead>
                  <TableHead>Hall Name</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Capacity</TableHead>
                  <TableHead>Booked By</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBookings.map((booking) => (
                  <TableRow key={booking.id}>
                    <TableCell className="font-medium">{booking.id}</TableCell>
                    <TableCell>{booking.hallName}</TableCell>
                    <TableCell className="flex items-center">
                      <Calendar className="h-4 w-4 mr-2 text-gray-400" />
                      {booking.date}
                    </TableCell>
                    <TableCell className="flex items-center">
                      <Users className="h-4 w-4 mr-2 text-gray-400" />
                      {booking.capacity}
                    </TableCell>
                    <TableCell>{booking.bookedBy}</TableCell>
                    <TableCell>{getStatusBadge(booking.status)}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Trash2 className="h-4 w-4 text-red-600" />
                        </Button>
                      </div>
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

