"use client";

import React from "react";
import dynamic from "next/dynamic";
import { useAppContext } from "@/context/AppContext";

// The reservation modal chunk only downloads when first opened.
const ReservationModal = dynamic(() => import("./ReservationModal"), { ssr: false });

export default function ReservationModalWrapper() {
  const { isReservationOpen, setIsReservationOpen } = useAppContext();
  if (!isReservationOpen) return null;
  return (
    <ReservationModal
      isOpen={isReservationOpen}
      onClose={() => setIsReservationOpen(false)}
    />
  );
}
