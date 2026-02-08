import { createContext, useContext, useState } from 'react';

const ModalContext = createContext(null);

export function ModalProvider({ children }) {
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);

  const openProjectModal = () => {
    setContactModalOpen(false);
    setProjectModalOpen(true);
  };

  const openContactModal = () => {
    setProjectModalOpen(false);
    setContactModalOpen(true);
  };

  const closeModals = () => {
    setProjectModalOpen(false);
    setContactModalOpen(false);
  };

  return (
    <ModalContext.Provider
      value={{
        projectModalOpen,
        contactModalOpen,
        openProjectModal,
        openContactModal,
        closeModals,
      }}
    >
      {children}
    </ModalContext.Provider>
  );
}

export function useModal() {
  const ctx = useContext(ModalContext);
  if (!ctx) throw new Error('useModal must be used within ModalProvider');
  return ctx;
}
