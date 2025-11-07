import { useState } from 'react';
import { useModal } from '@/contexts/ModalContext';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus } from 'lucide-react';

export default function AddCurrencyModal() {
  const { closeModal } = useModal();
  const [formData, setFormData] = useState({
    currencyCode: '',
    currencyName: '',
    exchangeRate: '',
    symbol: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Currency data:', formData);
    closeModal();
  };

  return (
    <Dialog open={true} onOpenChange={closeModal}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Add Currency Rate</DialogTitle>
          <DialogDescription>
            Add a new currency exchange rate
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Currency Code *</label>
              <Input
                name="currencyCode"
                placeholder="USD"
                value={formData.currencyCode}
                onChange={handleInputChange}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Currency Name *</label>
              <Input
                name="currencyName"
                placeholder="US Dollar"
                value={formData.currencyName}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Exchange Rate *</label>
              <Input
                name="exchangeRate"
                type="number"
                placeholder="1.0"
                step="0.01"
                value={formData.exchangeRate}
                onChange={handleInputChange}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Symbol *</label>
              <Input
                name="symbol"
                placeholder="$"
                value={formData.symbol}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="submit"
              className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700"
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Currency
            </Button>
            <Button type="button" variant="outline" onClick={closeModal}>
              Cancel
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

