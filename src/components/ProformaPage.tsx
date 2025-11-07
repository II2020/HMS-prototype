import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Search, Plus, Download, Eye } from 'lucide-react';

const mockProformas = [
  { id: 'PRO-001', guest: 'John Smith', amount: 450, date: '2024-01-15', status: 'Pending', dueDate: '2024-02-15' },
  { id: 'PRO-002', guest: 'Sarah Johnson', amount: 890, date: '2024-01-14', status: 'Accepted', dueDate: '2024-02-14' },
  { id: 'PRO-003', guest: 'Michael Brown', amount: 650, date: '2024-01-13', status: 'Pending', dueDate: '2024-02-13' },
  { id: 'PRO-004', guest: 'Emily Davis', amount: 1200, date: '2024-01-12', status: 'Rejected', dueDate: '2024-02-12' },
];

export default function ProformaPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProformas = mockProformas.filter(pro =>
    pro.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    pro.guest.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusBadge = (status: string) => {
    const variants: Record<string, string> = {
      Pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
      Accepted: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      Rejected: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
    };
    return <Badge className={variants[status]} variant="secondary">{status}</Badge>;
  };

  const stats = [
    { label: 'Total Proformas', value: mockProformas.length, color: 'text-blue-600' },
    { label: 'Pending', value: mockProformas.filter(p => p.status === 'Pending').length, color: 'text-yellow-600' },
    { label: 'Accepted', value: mockProformas.filter(p => p.status === 'Accepted').length, color: 'text-green-600' },
    { label: 'Total Value', value: `$${mockProformas.reduce((sum, p) => sum + p.amount, 0)}`, color: 'text-emerald-600' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Proforma Invoices</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Manage proforma invoices and quotations
          </p>
        </div>
        <Button className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700">
          <Plus className="mr-2 h-4 w-4" />
          New Proforma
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
            <CardTitle>All Proforma Invoices</CardTitle>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search proformas..."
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
                  <TableHead>Proforma ID</TableHead>
                  <TableHead>Guest</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProformas.map((proforma) => (
                  <TableRow key={proforma.id}>
                    <TableCell className="font-medium">{proforma.id}</TableCell>
                    <TableCell>{proforma.guest}</TableCell>
                    <TableCell>{proforma.date}</TableCell>
                    <TableCell>{proforma.dueDate}</TableCell>
                    <TableCell className="text-green-600 font-semibold">${proforma.amount}</TableCell>
                    <TableCell>{getStatusBadge(proforma.status)}</TableCell>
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

