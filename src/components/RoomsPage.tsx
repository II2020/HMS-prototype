import { useState } from 'react';
import { useModal } from '@/contexts/ModalContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Search, Plus, Edit, Trash2, Bed, Users, DollarSign } from 'lucide-react';

const mockRooms = [
  { id: '101', type: 'Deluxe', status: 'available', capacity: 2, price: 150, amenities: ['WiFi', 'TV', 'AC'] },
  { id: '102', type: 'Standard', status: 'occupied', capacity: 2, price: 100, amenities: ['WiFi', 'TV'] },
  { id: '201', type: 'Suite', status: 'available', capacity: 4, price: 300, amenities: ['WiFi', 'TV', 'AC', 'Balcony'] },
  { id: '202', type: 'Deluxe', status: 'maintenance', capacity: 2, price: 150, amenities: ['WiFi', 'TV', 'AC'] },
  { id: '301', type: 'Standard', status: 'available', capacity: 2, price: 100, amenities: ['WiFi', 'TV'] },
  { id: '302', type: 'Suite', status: 'occupied', capacity: 4, price: 300, amenities: ['WiFi', 'TV', 'AC', 'Balcony'] },
];

export default function RoomsPage() {
  const { openModal } = useModal();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredRooms = mockRooms.filter(room =>
    room.id.includes(searchQuery) || room.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusBadge = (status: string) => {
    const variants: Record<string, string> = {
      available: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      occupied: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
      maintenance: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    };
    return <Badge className={variants[status]} variant="secondary">{status}</Badge>;
  };

  const stats = [
    { label: 'Total Rooms', value: mockRooms.length, icon: Bed, color: 'text-blue-600' },
    { label: 'Available', value: mockRooms.filter(r => r.status === 'available').length, icon: Bed, color: 'text-green-600' },
    { label: 'Occupied', value: mockRooms.filter(r => r.status === 'occupied').length, icon: Users, color: 'text-red-600' },
    { label: 'Avg. Price', value: `$${Math.round(mockRooms.reduce((sum, r) => sum + r.price, 0) / mockRooms.length)}`, icon: DollarSign, color: 'text-emerald-600' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Rooms</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Manage your hotel rooms and availability
          </p>
        </div>
        <Button
          onClick={() => openModal('addRoom')}
          className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700"
        >
          <Plus className="mr-2 h-4 w-4" />
          Add Room
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label}>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400 flex items-center">
                  <Icon className="h-4 w-4 mr-2" />
                  {stat.label}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>All Rooms</CardTitle>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search rooms..."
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
                  <TableHead>Room Number</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Capacity</TableHead>
                  <TableHead>Price/Night</TableHead>
                  <TableHead>Amenities</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRooms.map((room) => (
                  <TableRow key={room.id}>
                    <TableCell className="font-medium">{room.id}</TableCell>
                    <TableCell>{room.type}</TableCell>
                    <TableCell>{getStatusBadge(room.status)}</TableCell>
                    <TableCell>{room.capacity} guests</TableCell>
                    <TableCell>${room.price}</TableCell>
                    <TableCell>
                      <div className="flex gap-1 flex-wrap">
                        {room.amenities.map(a => (
                          <Badge key={a} variant="outline" className="text-xs">{a}</Badge>
                        ))}
                      </div>
                    </TableCell>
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