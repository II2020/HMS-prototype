import { useModal } from '@/contexts/ModalContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Plus, Edit, Percent } from 'lucide-react';

const mockTaxRates = [
  { id: '1', name: 'VAT', rate: 15, type: 'Percentage', applicableTo: 'All Services', status: 'Active' },
  { id: '2', name: 'Service Tax', rate: 10, type: 'Percentage', applicableTo: 'Room Service', status: 'Active' },
  { id: '3', name: 'Tourism Tax', rate: 5, type: 'Percentage', applicableTo: 'Accommodation', status: 'Active' },
  { id: '4', name: 'City Tax', rate: 2, type: 'Fixed', applicableTo: 'Per Night', status: 'Active' },
];

export default function TaxPage() {
  const { openModal } = useModal();
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Tax</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Configure tax settings and rates
          </p>
        </div>
        <Button
          onClick={() => openModal('addTax')}
          className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700"
        >
          <Plus className="mr-2 h-4 w-4" />
          Add Tax Rate
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Tax Types</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{mockTaxRates.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400 flex items-center">
              <Percent className="h-4 w-4 mr-2" />
              Avg Tax Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {Math.round(mockTaxRates.reduce((sum, t) => sum + t.rate, 0) / mockTaxRates.length)}%
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">Active Taxes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-600">{mockTaxRates.filter(t => t.status === 'Active').length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Tax Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">
              {mockTaxRates.reduce((sum, t) => sum + t.rate, 0)}%
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Tax Configuration</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Tax Name</TableHead>
                  <TableHead>Rate</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Applicable To</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockTaxRates.map((tax) => (
                  <TableRow key={tax.id}>
                    <TableCell className="font-medium">{tax.name}</TableCell>
                    <TableCell className="font-bold text-emerald-600">{tax.rate}%</TableCell>
                    <TableCell>{tax.type}</TableCell>
                    <TableCell>{tax.applicableTo}</TableCell>
                    <TableCell>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        {tax.status}
                      </span>
                    </TableCell>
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

      <Card>
        <CardHeader>
          <CardTitle>Tax Calculator</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="amount">Base Amount</Label>
              <Input id="amount" type="number" placeholder="Enter amount" defaultValue="1000" />
            </div>
            <div className="space-y-2">
              <Label>Total Tax</Label>
              <div className="h-10 px-3 py-2 border rounded-md bg-gray-50 dark:bg-gray-800 flex items-center">
                <span className="font-bold text-emerald-600">$320.00</span>
              </div>
            </div>
          </div>
          <div className="space-y-2">
            <Label>Tax Breakdown</Label>
            <div className="border rounded-md p-4 space-y-2">
              {mockTaxRates.map((tax) => (
                <div key={tax.id} className="flex justify-between text-sm">
                  <span>{tax.name} ({tax.rate}%)</span>
                  <span className="font-medium">${(1000 * tax.rate / 100).toFixed(2)}</span>
                </div>
              ))}
              <div className="border-t pt-2 flex justify-between font-bold">
                <span>Total Amount (incl. tax)</span>
                <span className="text-emerald-600">$1,320.00</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}