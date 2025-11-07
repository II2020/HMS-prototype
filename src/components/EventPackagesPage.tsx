import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Search, Plus, Edit, Trash2, Users } from 'lucide-react';

const mockEventPackages = [
  { id: 'EP-001', name: 'Wedding Gold', capacity: 200, price: 5000, includes: 'Catering, Decoration, Music', status: 'Active' },
  { id: 'EP-002', name: 'Corporate Platinum', capacity: 150, price: 3500, includes: 'Catering, AV Setup, WiFi', status: 'Active' },
  { id: 'EP-003', name: 'Birthday Silver', capacity: 100, price: 2000, includes: 'Catering, Cake, Decorations', status: 'Active' },
  { id: 'EP-004', name: 'Conference Basic', capacity: 300, price: 2500, includes: 'Venue, Tables, Chairs', status: 'Inactive' },
];

export default function EventPackagesPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPackages = mockEventPackages.filter(ep =>
    ep.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    ep.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusBadge = (status: string) => {
    const variants: Record<string, string> = {
      Active: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      Inactive: 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200',
    };
    return <Badge className={variants[status]} variant="secondary">{status}</Badge>;
  };

  const stats = [
    { label: 'Total Packages', value: mockEventPackages.length, color: 'text-blue-600' },
    { label: 'Active', value: mockEventPackages.filter(ep => ep.status === 'Active').length, color: 'text-green-600' },
    { label: 'Avg Price', value: `$${Math.round(mockEventPackages.reduce((sum, ep) => sum + ep.price, 0) / mockEventPackages.length)}`, color: 'text-emerald-600' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Event Packages</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Manage event packages and offerings
          </p>
        </div>
        <Button className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700">
          <Plus className="mr-2 h-4 w-4" />
          New Package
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
            <CardTitle>All Event Packages</CardTitle>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search packages..."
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
                  <TableHead>Package ID</TableHead>
                  <TableHead>Package Name</TableHead>
                  <TableHead>Capacity</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Includes</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPackages.map((pkg) => (
                  <TableRow key={pkg.id}>
                    <TableCell className="font-medium">{pkg.id}</TableCell>
                    <TableCell>{pkg.name}</TableCell>
                    <TableCell className="flex items-center">
                      <Users className="h-4 w-4 mr-2 text-gray-400" />
                      {pkg.capacity}
                    </TableCell>
                    <TableCell className="text-emerald-600 font-semibold">${pkg.price}</TableCell>
                    <TableCell className="text-sm text-gray-600 dark:text-gray-400">{pkg.includes}</TableCell>
                    <TableCell>{getStatusBadge(pkg.status)}</TableCell>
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

