import { useState } from 'react';
import { useModal } from '@/contexts/ModalContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, Plus, Download, FileText, Receipt, CreditCard } from 'lucide-react';

const mockInvoices = [
  { id: 'INV-001', type: 'Proforma', guest: 'John Smith', amount: 450, date: '2024-01-15', status: 'Pending' },
  { id: 'INV-002', type: 'Receipt', guest: 'Sarah Johnson', amount: 890, date: '2024-01-14', status: 'Paid' },
  { id: 'INV-003', type: 'Refund', guest: 'Michael Brown', amount: -150, date: '2024-01-13', status: 'Processed' },
  { id: 'INV-004', type: 'Credit Note', guest: 'Emily Davis', amount: -75, date: '2024-01-12', status: 'Issued' },
  { id: 'INV-005', type: 'Additional', guest: 'David Wilson', amount: 120, date: '2024-01-11', status: 'Paid' },
];

export default function InvoicingPage() {
  const { openModal } = useModal();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredInvoices = mockInvoices.filter(inv =>
    inv.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    inv.guest.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusBadge = (status: string) => {
    const variants: Record<string, string> = {
      Pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
      Paid: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      Processed: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      Issued: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
    };
    return <Badge className={variants[status]} variant="secondary">{status}</Badge>;
  };

  const stats = [
    { label: 'Total Invoices', value: mockInvoices.length, icon: FileText, color: 'text-blue-600' },
    { label: 'Paid', value: mockInvoices.filter(i => i.status === 'Paid').length, icon: Receipt, color: 'text-green-600' },
    { label: 'Pending', value: mockInvoices.filter(i => i.status === 'Pending').length, icon: CreditCard, color: 'text-yellow-600' },
    { label: 'Total Amount', value: `$${mockInvoices.filter(i => i.amount > 0).reduce((sum, i) => sum + i.amount, 0)}`, icon: FileText, color: 'text-emerald-600' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Invoicing</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Manage invoices and billing
          </p>
        </div>
        <Button
          onClick={() => openModal('addInvoice')}
          className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700"
        >
          <Plus className="mr-2 h-4 w-4" />
          New Invoice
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
            <CardTitle>All Invoices</CardTitle>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search invoices..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all" className="space-y-4">
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="proforma">Proforma</TabsTrigger>
              <TabsTrigger value="receipts">Receipts</TabsTrigger>
              <TabsTrigger value="refunds">Refunds</TabsTrigger>
              <TabsTrigger value="credit">Credit Notes</TabsTrigger>
            </TabsList>
            <TabsContent value="all">
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Invoice ID</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Guest</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredInvoices.map((invoice) => (
                      <TableRow key={invoice.id}>
                        <TableCell className="font-medium">{invoice.id}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{invoice.type}</Badge>
                        </TableCell>
                        <TableCell>{invoice.guest}</TableCell>
                        <TableCell>{invoice.date}</TableCell>
                        <TableCell className={invoice.amount < 0 ? 'text-red-600' : 'text-green-600'}>
                          ${Math.abs(invoice.amount)}
                        </TableCell>
                        <TableCell>{getStatusBadge(invoice.status)}</TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="icon">
                            <Download className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}