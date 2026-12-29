import HomePage from "@/components/HomePage";
import OpenReservation from "@/components/OpenReservation";
import { reservationMetadata } from "@/lib/reservationMeta";

export const revalidate = 86400;
export const metadata = reservationMetadata("tr");

export default function ReservationPage() {
  return (
    <>
      <OpenReservation />
      <HomePage lang="tr" />
    </>
  );
}
