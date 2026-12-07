import { ExternalLink, Newspaper, ShieldCheck } from "lucide-react";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
    "/news",
    "IT-News und Sicherheitshinweise",
    "Weiterführende Quellen für IT-Nachrichten und Sicherheitshinweise vom BSI und von heise online.",
);

const sources = [
    {
        title: "heise online",
        description: "Nachrichten zu IT, Digitalisierung und Sicherheit.",
        url: "https://www.heise.de/",
        icon: Newspaper,
    },
    {
        title: "Bundesamt für Sicherheit in der Informationstechnik",
        description: "Aktuelle Meldungen und Empfehlungen zur IT-Sicherheit.",
        url: "https://www.bsi.bund.de/DE/Themen/Verbraucherinnen-und-Verbraucher/verbraucherinnen-und-verbraucher_node.html",
        icon: ShieldCheck,
    },
];

export default function NewsPage() {
    return (
        <main id="inhalt" tabIndex={-1} className="bg-black min-h-screen text-white pt-32 pb-20 px-4 md:px-6 relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] max-w-full h-[600px] bg-yellow-500/10 rounded-full blur-[150px] pointer-events-none" />
            <div className="max-w-7xl mx-auto relative">
                <header className="text-center mb-16">
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tight mb-6">
                        IT-<span className="text-yellow-400">News</span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">
                        Quellen für aktuelle IT-Nachrichten und Sicherheitshinweise.
                    </p>
                </header>
                <ul className="grid max-w-4xl mx-auto grid-cols-1 md:grid-cols-2 gap-6">
                    {sources.map(({ title, description, url, icon: Icon }) => (
                        <li key={url} className="flex">
                            <a href={url} rel="noreferrer" className="group w-full bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-yellow-500/50 transition-colors">
                                <Icon className="w-6 h-6 text-yellow-400 mb-4" aria-hidden="true" />
                                <h2 className="text-lg font-bold mb-3 group-hover:text-yellow-400">
                                    {title} <ExternalLink className="w-4 h-4 inline" aria-hidden="true" />
                                </h2>
                                <p className="text-gray-400">{description}</p>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </main>
    );
}
