import { pageMetadata } from "@/lib/site";
import HomeContent from "./HomeContent";

export const metadata = pageMetadata(
    "/",
    "IT-Service in Waldmohr und Kusel",
    "IT-Service für Unternehmen und Privatkunden in Waldmohr, Kusel und Umgebung. Beratung zu Netzwerken, Cloud und Videoüberwachung.",
);

export default function Home() {
    return <HomeContent />;
}
