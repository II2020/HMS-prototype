import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Search, Plus, Download, Eye } from 'lucide-react';

const mockAdditionalBilling = [
  { id: 'AB-001', guest: 'John Smith', service: 'Room Service', amount: 45, date: '2024-01-15', status: 'Billed' },
  { id: 'AB-002', guest: 'Sarah Johnson', service: 'Laundry', amount: 30, date: '2024-01-14', status: 'Pending' },
  { id: 'AB-003', guest: 'Michael Brown', service: 'Parking', amount: 20, date: '2024-01-13', status: 'Billed' },
  { id: 'AB-004', guest: 'Emily Davis', service: 'Spa Services', amount: 120, date: '2024-01-12', status: 'Billed' },
];

export default function AdditionalBillingPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredBilling = mockAdditionalBilling.filter(ab =>
    ab.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    ab.guest.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusBadge = (status: string) => {
    const variants: Record<string, string> = {
      Billed: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      Pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    };
    return <Badge className={variants[status]} variant="secondary">{status}</Badge>;
  };

  const stats = [
    { label: 'Total Charges', value: mockAdditionalBilling.length, color: 'text-blue-600' },
    { label: 'Billed', value: mockAdditionalBilling.filter(ab => ab.status === 'Billed').length, color: 'text-green-600' },
    { label: 'Pending', value: mockAdditionalBilling.filter(ab => ab.status === 'Pending').length, color: 'text-yellow-600' },
    { label: 'Total Amount', value: `$${mockAdditionalBilling.reduce((sum, ab) => sum + ab.amount, 0)}`, color: 'text-emerald-600' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Additional Billing</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Manage additional charges and services
          </p>
        </div>
        <Button className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700">
          <Plus className="mr-2 h-4 w-4" />
          Add Charge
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
            <CardTitle>All Additional Charges</CardTitle>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search charges..."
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
                  <TableHead>Charge ID</TableHead>
                  <TableHead>Guest</TableHead>
                  <TableHead>Service</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBilling.map((billing) => (
                  <TableRow key={billing.id}>
                    <TableCell className="font-medium">{billing.id}</TableCell>
                    <TableCell>{billing.guest}</TableCell>
                    <TableCell>{billing.service}</TableCell>
                    <TableCell>{billing.date}</TableCell>
                    <TableCell className="text-emerald-600 font-semibold">${billing.amount}</TableCell>
                    <TableCell>{getStatusBadge(billing.status)}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Download className="h-4 w-4" />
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

