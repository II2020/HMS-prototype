import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Search, Plus, MessageSquare, CheckCircle, XCircle, Clock } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const mockInquiries = [
  { id: 'INQ-001', guest: 'John Smith', email: 'john@email.com', phone: '+1-555-0101', roomType: 'Deluxe', checkIn: '2024-02-15', checkOut: '2024-02-18', guests: 2, status: 'pending', date: '2024-01-10' },
  { id: 'INQ-002', guest: 'Sarah Johnson', email: 'sarah@email.com', phone: '+1-555-0102', roomType: 'Suite', checkIn: '2024-02-20', checkOut: '2024-02-25', guests: 4, status: 'responded', date: '2024-01-11' },
  { id: 'INQ-003', guest: 'Michael Brown', email: 'michael@email.com', phone: '+1-555-0103', roomType: 'Standard', checkIn: '2024-02-10', checkOut: '2024-02-12', guests: 2, status: 'converted', date: '2024-01-09' },
  { id: 'INQ-004', guest: 'Emily Davis', email: 'emily@email.com', phone: '+1-555-0104', roomType: 'Deluxe', checkIn: '2024-03-01', checkOut: '2024-03-05', guests: 3, status: 'pending', date: '2024-01-12' },
  { id: 'INQ-005', guest: 'David Wilson', email: 'david@email.com', phone: '+1-555-0105', roomType: 'Suite', checkIn: '2024-02-28', checkOut: '2024-03-02', guests: 2, status: 'cancelled', date: '2024-01-08' },
];

export default function InquiriesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const { toast } = useToast();

  const filteredInquiries = mockInquiries.filter(
    (inquiry) =>
      inquiry.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inquiry.guest.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inquiry.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { className: string; icon: any }> = {
      pending: { className: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200', icon: Clock },
      responded: { className: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200', icon: MessageSquare },
      converted: { className: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200', icon: CheckCircle },
      cancelled: { className: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200', icon: XCircle },
    };
    const Icon = variants[status].icon;
    return (
      <Badge className={variants[status].className} variant="secondary">
        <Icon className="h-3 w-3 mr-1" />
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  const stats = [
    { label: 'Total Inquiries', value: mockInquiries.length, color: 'text-blue-600' },
    { label: 'Pending', value: mockInquiries.filter(i => i.status === 'pending').length, color: 'text-yellow-600' },
    { label: 'Converted', value: mockInquiries.filter(i => i.status === 'converted').length, color: 'text-green-600' },
    { label: 'Response Rate', value: '85%', color: 'text-emerald-600' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Reservation Inquiries</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Manage and respond to booking inquiries
          </p>
        </div>
        <Button className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700">
          <Plus className="mr-2 h-4 w-4" />
          New Inquiry
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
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
            <CardTitle>All Inquiries</CardTitle>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search inquiries..."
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
                  <TableHead>Inquiry ID</TableHead>
                  <TableHead>Guest Name</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Room Type</TableHead>
                  <TableHead>Check-in</TableHead>
                  <TableHead>Check-out</TableHead>
                  <TableHead>Guests</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredInquiries.map((inquiry) => (
                  <TableRow key={inquiry.id}>
                    <TableCell className="font-medium">{inquiry.id}</TableCell>
                    <TableCell>{inquiry.guest}</TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <div>{inquiry.email}</div>
                        <div className="text-gray-500">{inquiry.phone}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{inquiry.roomType}</Badge>
                    </TableCell>
                    <TableCell>{inquiry.checkIn}</TableCell>
                    <TableCell>{inquiry.checkOut}</TableCell>
                    <TableCell>{inquiry.guests}</TableCell>
                    <TableCell>{getStatusBadge(inquiry.status)}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="outline" size="sm">
                        <MessageSquare className="h-4 w-4 mr-1" />
                        Respond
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
