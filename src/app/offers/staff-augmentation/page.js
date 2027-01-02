import OfferPage from "@/components/offers/OfferPage";
import { offer } from "@/data/offers/staff-augmentation";

export const metadata = offer.metadata;

export default function Page() {
    return <OfferPage content={offer} />;
}
