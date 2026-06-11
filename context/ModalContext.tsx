import React, { createContext, useContext, useMemo, useState } from "react";

interface ModalContextType {
  isModalVisible: boolean;
  setIsModalVisible: (visible: boolean) => void;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export const ModalProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [isModalVisible, setIsModalVisible] = useState(false);

  const contextValue = useMemo(
    () => ({
      isModalVisible,
      setIsModalVisible,
    }),
    [isModalVisible, setIsModalVisible],
  );

  return (
    <ModalContext.Provider value={contextValue}>
      {children}
    </ModalContext.Provider>
  );
};

export const useModal = () => {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error("useModal must be used within a ModalProvider");
  }
  return context;
};
