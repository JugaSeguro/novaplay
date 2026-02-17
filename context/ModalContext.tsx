
import React, { createContext, useContext, useState, ReactNode } from 'react';

type ModalType = 'LEAD' | 'INFO' | 'VIDEO' | null;

interface ModalData {
    title?: string;
    content?: string | ReactNode;
    longDescription?: string;
    features?: string[];
    highlight?: string;
    videoUrl?: string;
    plan?: string;
    link?: string;
}

interface ModalContextType {
    isOpen: boolean;
    type: ModalType;
    data: ModalData;
    openModal: (type: ModalType, data?: ModalData) => void;
    closeModal: () => void;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export const ModalProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [type, setType] = useState<ModalType>(null);
    const [data, setData] = useState<ModalData>({});

    const openModal = (type: ModalType, data: ModalData = {}) => {
        setType(type);
        setData(data);
        setIsOpen(true);
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        setIsOpen(false);
        document.body.style.overflow = 'unset';
        // Reset data after animation might be better but for now:
        setTimeout(() => {
            setType(null);
            setData({});
        }, 300);
    };

    return (
        <ModalContext.Provider value={{ isOpen, type, data, openModal, closeModal }}>
            {children}
        </ModalContext.Provider>
    );
};

export const useModal = () => {
    const context = useContext(ModalContext);
    if (context === undefined) {
        throw new Error('useModal must be used within a ModalProvider');
    }
    return context;
};
