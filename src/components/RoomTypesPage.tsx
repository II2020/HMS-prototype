import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Search, Plus, Edit, Trash2 } from 'lucide-react';

const mockRoomTypes = [
  { id: 1, name: 'Standard Room', capacity: 2, basePrice: 100, description: 'Comfortable room with basic amenities' },
  { id: 2, name: 'Deluxe Room', capacity: 2, basePrice: 150, description: 'Spacious room with premium amenities' },
  { id: 3, name: 'Suite', capacity: 4, basePrice: 300, description: 'Luxury suite with separate living area' },
  { id: 4, name: 'Family Room', capacity: 4, basePrice: 250, description: 'Large room suitable for families' },
];

export default function RoomTypesPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredRoomTypes = mockRoomTypes.filter(rt =>
    rt.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const stats = [
    { label: 'Total Room Types', value: mockRoomTypes.length, color: 'text-blue-600' },
    { label: 'Average Capacity', value: Math.round(mockRoomTypes.reduce((sum, rt) => sum + rt.capacity, 0) / mockRoomTypes.length), color: 'text-emerald-600' },
    { label: 'Avg Base Price', value: `$${Math.round(mockRoomTypes.reduce((sum, rt) => sum + rt.basePrice, 0) / mockRoomTypes.length)}`, color: 'text-purple-600' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Room Types</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Manage room types and categories
          </p>
        </div>
        <Button className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700">
          <Plus className="mr-2 h-4 w-4" />
          New Room Type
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
            <CardTitle>All Room Types</CardTitle>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search room types..."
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
                  <TableHead>Room Type</TableHead>
                  <TableHead>Capacity</TableHead>
                  <TableHead>Base Price</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRoomTypes.map((roomType) => (
                  <TableRow key={roomType.id}>
                    <TableCell className="font-medium">{roomType.name}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{roomType.capacity} guests</Badge>
                    </TableCell>
                    <TableCell className="text-emerald-600 font-semibold">${roomType.basePrice}</TableCell>
                    <TableCell className="text-sm text-gray-600 dark:text-gray-400">{roomType.description}</TableCell>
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

