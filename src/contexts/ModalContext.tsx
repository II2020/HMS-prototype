import React, { createContext, useContext, useState } from 'react';

export type ModalType = 
  | 'addReservation'
  | 'addGuest'
  | 'addInvoice'
  | 'addRoom'
  | 'addChannel'
  | 'addPricing'
  | 'addService'
  | 'addEvent'
  | 'addTax'
  | 'addVAT'
  | 'addPolicy'
  | 'addCurrency'
  | null;

interface ModalContextType {
  activeModal: ModalType;
  openModal: (modal: ModalType) => void;
  closeModal: () => void;
  isOpen: boolean;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export function ModalProvider({ children }: { children: React.ReactNode }) {
  const [activeModal, setActiveModal] = useState<ModalType>(null);

  const openModal = (modal: ModalType) => {
    setActiveModal(modal);
  };

  const closeModal = () => {
    setActiveModal(null);
  };

  const isOpen = activeModal !== null;

  return (
    <ModalContext.Provider value={{ activeModal, openModal, closeModal, isOpen }}>
      {children}
    </ModalContext.Provider>
  );
}

export function useModal() {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error('useModal must be used within ModalProvider');
  }
  return context;
}

