import { useModal } from '@/contexts/ModalContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Plus, Edit, TrendingUp, TrendingDown, DollarSign } from 'lucide-react';

const mockCurrencies = [
  { id: '1', code: 'USD', name: 'US Dollar', symbol: '$', rate: 1.00, change: 0, lastUpdated: '2024-01-15 10:00' },
  { id: '2', code: 'EUR', name: 'Euro', symbol: '€', rate: 0.92, change: 0.5, lastUpdated: '2024-01-15 10:00' },
  { id: '3', code: 'GBP', name: 'British Pound', symbol: '£', rate: 0.79, change: -0.3, lastUpdated: '2024-01-15 10:00' },
  { id: '4', code: 'JPY', name: 'Japanese Yen', symbol: '¥', rate: 149.50, change: 1.2, lastUpdated: '2024-01-15 10:00' },
  { id: '5', code: 'AUD', name: 'Australian Dollar', symbol: 'A$', rate: 1.52, change: 0.8, lastUpdated: '2024-01-15 10:00' },
  { id: '6', code: 'CAD', name: 'Canadian Dollar', symbol: 'C$', rate: 1.35, change: -0.2, lastUpdated: '2024-01-15 10:00' },
];

export default function CurrencyPage() {
  const { openModal } = useModal();
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Currency Rates</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Manage multi-currency operations and exchange rates
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            Refresh Rates
          </Button>
          <Button
            onClick={() => openModal('addCurrency')}
            className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700"
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Currency
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">Supported Currencies</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{mockCurrencies.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">Base Currency</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">USD</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">Last Updated</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm font-medium text-gray-600 dark:text-gray-300">Today, 10:00 AM</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">Auto Update</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm font-medium text-emerald-600">Enabled</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Exchange Rates</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Currency</TableHead>
                  <TableHead>Code</TableHead>
                  <TableHead>Symbol</TableHead>
                  <TableHead>Exchange Rate</TableHead>
                  <TableHead>24h Change</TableHead>
                  <TableHead>Last Updated</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockCurrencies.map((currency) => (
                  <TableRow key={currency.id}>
                    <TableCell className="font-medium">{currency.name}</TableCell>
                    <TableCell>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {currency.code}
                      </span>
                    </TableCell>
                    <TableCell className="text-lg">{currency.symbol}</TableCell>
                    <TableCell className="font-bold">{currency.rate.toFixed(2)}</TableCell>
                    <TableCell>
                      <div className={`flex items-center ${currency.change > 0 ? 'text-green-600' : currency.change < 0 ? 'text-red-600' : 'text-gray-600'}`}>
                        {currency.change > 0 ? <TrendingUp className="h-4 w-4 mr-1" /> : currency.change < 0 ? <TrendingDown className="h-4 w-4 mr-1" /> : null}
                        {currency.change !== 0 ? `${currency.change > 0 ? '+' : ''}${currency.change}%` : 'No change'}
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-gray-500">{currency.lastUpdated}</TableCell>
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
          <CardTitle className="flex items-center">
            <DollarSign className="h-5 w-5 mr-2" />
            Currency Converter
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="amount">Amount</Label>
              <Input id="amount" type="number" placeholder="Enter amount" defaultValue="1000" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="from">From Currency</Label>
              <select id="from" className="w-full h-10 px-3 py-2 border rounded-md bg-white dark:bg-gray-800">
                <option value="USD">USD - US Dollar</option>
                <option value="EUR">EUR - Euro</option>
                <option value="GBP">GBP - British Pound</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="to">To Currency</Label>
              <select id="to" className="w-full h-10 px-3 py-2 border rounded-md bg-white dark:bg-gray-800">
                <option value="EUR">EUR - Euro</option>
                <option value="USD">USD - US Dollar</option>
                <option value="GBP">GBP - British Pound</option>
              </select>
            </div>
          </div>
          <div className="border rounded-lg p-6 bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-gray-800 dark:to-gray-700">
            <div className="text-center">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Converted Amount</p>
              <p className="text-4xl font-bold text-emerald-600">€920.00</p>
              <p className="text-sm text-gray-500 mt-2">1 USD = 0.92 EUR</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}