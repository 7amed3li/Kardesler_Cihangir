import ReservationModal from "@/components/ReservationModal";
import { reservationMetadata } from "@/lib/reservationMeta";

export const revalidate = false;

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return reservationMetadata(lang);
}

export default async function LocalizedReservationPage({ params }) {
  const { lang } = await params;
  return (
    <ReservationModal inline isOpen />
  );
}
