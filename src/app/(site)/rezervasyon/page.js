import ReservationModal from "@/components/ReservationModal";
import { reservationMetadata } from "@/lib/reservationMeta";

export const revalidate = 86400;
export const metadata = reservationMetadata("tr");

export default function ReservationPage() {
  return (
    <ReservationModal inline isOpen />
  );
}
