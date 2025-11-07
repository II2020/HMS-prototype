import { useState } from 'react';
import { useModal } from '@/contexts/ModalContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Search, Plus, Edit, Mail, Phone, MapPin } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

const mockGuests = [
  { id: '1', name: 'John Smith', email: 'john@email.com', phone: '+1-555-0101', country: 'USA', visits: 5, totalSpent: 2250, status: 'VIP' },
  { id: '2', name: 'Sarah Johnson', email: 'sarah@email.com', phone: '+1-555-0102', country: 'Canada', visits: 3, totalSpent: 1890, status: 'Regular' },
  { id: '3', name: 'Michael Brown', email: 'michael@email.com', phone: '+1-555-0103', country: 'UK', visits: 2, totalSpent: 1350, status: 'Regular' },
  { id: '4', name: 'Emily Davis', email: 'emily@email.com', phone: '+1-555-0104', country: 'Australia', visits: 8, totalSpent: 4200, status: 'VIP' },
  { id: '5', name: 'David Wilson', email: 'david@email.com', phone: '+1-555-0105', country: 'USA', visits: 1, totalSpent: 280, status: 'New' },
];

export default function GuestsPage() {
  const { openModal } = useModal();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredGuests = mockGuests.filter(guest =>
    guest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    guest.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusBadge = (status: string) => {
    const variants: Record<string, string> = {
      VIP: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
      Regular: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      New: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    };
    return <Badge className={variants[status]} variant="secondary">{status}</Badge>;
  };

  const stats = [
    { label: 'Total Guests', value: mockGuests.length, color: 'text-blue-600' },
    { label: 'VIP Guests', value: mockGuests.filter(g => g.status === 'VIP').length, color: 'text-purple-600' },
    { label: 'New This Month', value: mockGuests.filter(g => g.status === 'New').length, color: 'text-green-600' },
    { label: 'Total Revenue', value: `$${mockGuests.reduce((sum, g) => sum + g.totalSpent, 0)}`, color: 'text-emerald-600' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Guests</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Manage guest information and history
          </p>
        </div>
        <Button
          onClick={() => openModal('addGuest')}
          className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700"
        >
          <Plus className="mr-2 h-4 w-4" />
          Add Guest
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
            <CardTitle>All Guests</CardTitle>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search guests..."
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
                  <TableHead>Guest</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Country</TableHead>
                  <TableHead>Visits</TableHead>
                  <TableHead>Total Spent</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredGuests.map((guest) => (
                  <TableRow key={guest.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarFallback className="bg-gradient-to-br from-emerald-500 to-teal-600 text-white">
                            {guest.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium">{guest.name}</div>
                          <div className="text-sm text-gray-500">ID: {guest.id}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="flex items-center text-sm">
                          <Mail className="h-3 w-3 mr-1 text-gray-400" />
                          {guest.email}
                        </div>
                        <div className="flex items-center text-sm">
                          <Phone className="h-3 w-3 mr-1 text-gray-400" />
                          {guest.phone}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center">
                        <MapPin className="h-3 w-3 mr-1 text-gray-400" />
                        {guest.country}
                      </div>
                    </TableCell>
                    <TableCell>{guest.visits}</TableCell>
                    <TableCell className="font-medium">${guest.totalSpent}</TableCell>
                    <TableCell>{getStatusBadge(guest.status)}</TableCell>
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