"use client";

import React from "react";
import { useAppContext } from "@/context/AppContext";
import { ArrowRight } from "lucide-react";

export default function ReserveButton({ label }) {
  const { setIsReservationOpen } = useAppContext();
  return (
    <button
      onClick={() => setIsReservationOpen(true)}
      className="min-h-[56px] px-10 bg-[#7A5F2E] hover:bg-[#6E4F1A] text-[#F7F2E7] font-bold text-xs sm:text-sm tracking-widest uppercase rounded-full transition-all duration-300 shadow-lg hover:shadow-xl inline-flex items-center justify-center gap-3"
    >
      <span>{label}</span>
      <ArrowRight size={16} />
    </button>
  );
}
