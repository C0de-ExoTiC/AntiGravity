import { pageMetadata } from "@/lib/site";
import KontaktContent from "./KontaktContent";

export const metadata = pageMetadata(
    "/kontakt",
    "Kontakt",
    "Kontakt zu CXZ-IT Solutions in Waldmohr per Formular, E-Mail oder Telefon.",
);

export default function Kontakt() {
    return <KontaktContent />;
}
