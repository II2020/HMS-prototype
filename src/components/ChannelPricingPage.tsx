import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Search, Plus, Edit, Trash2 } from 'lucide-react';

const mockChannelPricing = [
  { id: 1, channel: 'Direct Booking', roomType: 'Standard', price: 100, commission: 0, status: 'Active' },
  { id: 2, channel: 'Booking.com', roomType: 'Standard', price: 95, commission: 15, status: 'Active' },
  { id: 3, channel: 'Airbnb', roomType: 'Deluxe', price: 160, commission: 12, status: 'Active' },
  { id: 4, channel: 'Expedia', roomType: 'Suite', price: 280, commission: 18, status: 'Inactive' },
];

export default function ChannelPricingPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPricing = mockChannelPricing.filter(cp =>
    cp.channel.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cp.roomType.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const stats = [
    { label: 'Total Channels', value: new Set(mockChannelPricing.map(cp => cp.channel)).size, color: 'text-blue-600' },
    { label: 'Active Listings', value: mockChannelPricing.filter(cp => cp.status === 'Active').length, color: 'text-green-600' },
    { label: 'Avg Commission', value: `${Math.round(mockChannelPricing.reduce((sum, cp) => sum + cp.commission, 0) / mockChannelPricing.length)}%`, color: 'text-purple-600' },
  ];

  const getStatusBadge = (status: string) => {
    const variants: Record<string, string> = {
      Active: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      Inactive: 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200',
    };
    return <Badge className={variants[status]} variant="secondary">{status}</Badge>;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Channel Pricing</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Manage pricing across different booking channels
          </p>
        </div>
        <Button className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700">
          <Plus className="mr-2 h-4 w-4" />
          Add Channel Pricing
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
            <CardTitle>Channel Pricing List</CardTitle>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search channels..."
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
                  <TableHead>Channel</TableHead>
                  <TableHead>Room Type</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Commission %</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPricing.map((pricing) => (
                  <TableRow key={pricing.id}>
                    <TableCell className="font-medium">{pricing.channel}</TableCell>
                    <TableCell>{pricing.roomType}</TableCell>
                    <TableCell className="text-emerald-600 font-semibold">${pricing.price}</TableCell>
                    <TableCell>{pricing.commission}%</TableCell>
                    <TableCell>{getStatusBadge(pricing.status)}</TableCell>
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

