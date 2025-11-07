import { useModal } from '@/contexts/ModalContext';
import AddReservationModal from './AddReservationModal';
import AddGuestModal from './AddGuestModal';
import AddInvoiceModal from './AddInvoiceModal';
import AddRoomModal from './AddRoomModal';
import AddChannelModal from './AddChannelModal';
import AddPricingModal from './AddPricingModal';
import AddServiceModal from './AddServiceModal';
import AddEventModal from './AddEventModal';
import AddTaxModal from './AddTaxModal';
import AddVATModal from './AddVATModal';
import AddPolicyModal from './AddPolicyModal';
import AddCurrencyModal from './AddCurrencyModal';

export default function ModalManager() {
  const { activeModal } = useModal();

  return (
    <>
      {activeModal === 'addReservation' && <AddReservationModal />}
      {activeModal === 'addGuest' && <AddGuestModal />}
      {activeModal === 'addInvoice' && <AddInvoiceModal />}
      {activeModal === 'addRoom' && <AddRoomModal />}
      {activeModal === 'addChannel' && <AddChannelModal />}
      {activeModal === 'addPricing' && <AddPricingModal />}
      {activeModal === 'addService' && <AddServiceModal />}
      {activeModal === 'addEvent' && <AddEventModal />}
      {activeModal === 'addTax' && <AddTaxModal />}
      {activeModal === 'addVAT' && <AddVATModal />}
      {activeModal === 'addPolicy' && <AddPolicyModal />}
      {activeModal === 'addCurrency' && <AddCurrencyModal />}
    </>
  );
}

