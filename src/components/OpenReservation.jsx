"use client";

import { useEffect } from "react";
import { useAppContext } from "@/context/AppContext";

// Direct reservation link (/rezervasyon): opens the form on arrival.
export default function OpenReservation() {
  const { setIsReservationOpen } = useAppContext();
  useEffect(() => {
    setIsReservationOpen(true);
  }, [setIsReservationOpen]);
  return null;
}
