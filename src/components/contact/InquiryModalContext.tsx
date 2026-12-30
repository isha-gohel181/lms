"use client";

import * as React from "react";

export type InquiryIntent = "project" | "consultation";

export interface InquiryModalOptions {
  intent?: InquiryIntent;
  topic?: string;
}

interface InquiryModalContextValue {
  isOpen: boolean;
  intent: InquiryIntent;
  topic: string;
  openModal: (options?: InquiryModalOptions) => void;
  closeModal: () => void;
  setOpen: (open: boolean) => void;
}

const InquiryModalContext = React.createContext<InquiryModalContextValue | null>(null);

export function InquiryModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [intent, setIntent] = React.useState<InquiryIntent>("project");
  const [topic, setTopic] = React.useState<string>("");

  const openModal = React.useCallback((options?: InquiryModalOptions) => {
    setIntent(options?.intent ?? "project");
    setTopic(options?.topic ?? "");
    setIsOpen(true);
  }, []);

  const closeModal = React.useCallback(() => {
    setIsOpen(false);
  }, []);

  const value = React.useMemo(
    () => ({
      isOpen,
      intent,
      topic,
      openModal,
      closeModal,
      setOpen: setIsOpen,
    }),
    [isOpen, intent, topic, openModal, closeModal]
  );

  return (
    <InquiryModalContext.Provider value={value}>
      {children}
    </InquiryModalContext.Provider>
  );
}

export function useInquiryModal() {
  const ctx = React.useContext(InquiryModalContext);
  if (!ctx) {
    throw new Error("useInquiryModal must be used inside InquiryModalProvider");
  }
  return ctx;
}
