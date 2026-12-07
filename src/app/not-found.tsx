import Link from "next/link";

export default function NotFound() {
    return (
        <main id="inhalt" tabIndex={-1} className="min-h-[65vh] px-6 pt-40 pb-20 text-center">
            <h1 className="text-4xl font-black text-yellow-400">Seite nicht gefunden</h1>
            <p className="my-6 text-gray-300">Die aufgerufene Adresse ist nicht verfügbar.</p>
            <Link href="/" className="btn-primary">Zur Startseite</Link>
        </main>
    );
}
