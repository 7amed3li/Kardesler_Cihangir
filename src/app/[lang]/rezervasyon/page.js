import HomePage from "@/components/HomePage";
import OpenReservation from "@/components/OpenReservation";
import { reservationMetadata } from "@/lib/reservationMeta";

export const revalidate = 86400;

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return reservationMetadata(lang);
}

export default async function LocalizedReservationPage({ params }) {
  const { lang } = await params;
  return (
    <>
      <OpenReservation />
      <HomePage lang={lang} />
    </>
  );
}
