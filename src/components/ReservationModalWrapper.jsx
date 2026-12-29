"use client";

import React, { useEffect } from "react";
import dynamic from "next/dynamic";
import { useAppContext } from "@/context/AppContext";

// The reservation modal chunk only downloads when first opened.
const ReservationModal = dynamic(() => import("./ReservationModal"), { ssr: false });

export default function ReservationModalWrapper() {
  const { isReservationOpen, setIsReservationOpen } = useAppContext();

  // Legacy direct link: /#rezervasyon (Google profile) opens the form.
  useEffect(() => {
    const openFromHash = () => {
      if (window.location.hash === "#rezervasyon") setIsReservationOpen(true);
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, [setIsReservationOpen]);

  if (!isReservationOpen) return null;
  return (
    <ReservationModal
      isOpen={isReservationOpen}
      onClose={() => setIsReservationOpen(false)}
    />
  );
}
