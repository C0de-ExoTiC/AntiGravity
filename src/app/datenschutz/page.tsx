import * as motion from "framer-motion/client";
import { Shield } from "lucide-react";
import { pageMetadata, site } from "@/lib/site";

export const metadata = pageMetadata(
    "/datenschutz",
    "Datenschutzerklärung",
    "Informationen zur Verarbeitung personenbezogener Daten beim Websitebesuch und bei der Kontaktaufnahme mit CXZ-IT Solutions.",
);

const sectionStyle = "space-y-4 border-t border-white/10 pt-8 first:border-t-0 first:pt-0";
const headingStyle = "text-2xl font-bold text-yellow-400";
const linkStyle = "text-yellow-300 underline underline-offset-2 hover:text-yellow-200";

export default function Datenschutz() {
    return (
        <main id="inhalt" tabIndex={-1} className="bg-black min-h-screen text-white pt-32 pb-20 px-6 relative overflow-hidden">
            <div className="absolute top-20 right-0 w-[400px] max-w-full h-[400px] bg-yellow-500/5 rounded-full blur-[100px] pointer-events-none" />
            <div className="max-w-3xl mx-auto">
                <motion.header
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <div className="inline-flex p-4 bg-yellow-500/10 rounded-2xl mb-6">
                        <Shield className="w-10 h-10 text-yellow-400" aria-hidden="true" />
                    </div>
                    <h1 className="text-4xl sm:text-5xl md:text-7xl font-black leading-tight tracking-tight text-yellow-400 [overflow-wrap:anywhere]">
                        Datenschutzerklärung
                    </h1>
                </motion.header>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                    className="bg-white/5 border border-white/10 rounded-[2rem] p-6 sm:p-8 md:p-12 backdrop-blur-xl space-y-8 text-gray-300 leading-relaxed"
                >
                    <section className={sectionStyle}>
                        <h2 className={headingStyle}>1. Verantwortlicher</h2>
                        <address className="not-italic">
                            {site.owner}, {site.name}<br />
                            {site.street}<br />
                            {site.postalCode} {site.city}, Deutschland<br />
                            <a className={linkStyle} href={`mailto:${site.email}`}>{site.email}</a><br />
                            <a className={linkStyle} href={site.phoneUri}>{site.phone}</a>
                        </address>
                    </section>
                    <section className={sectionStyle}>
                        <h2 className={headingStyle}>2. Websitebetrieb und Protokolldaten</h2>
                        <p>
                            Die Website wird über Vercel bereitgestellt. Beim Abruf erhält der Hostingdienst technische
                            Anfragedaten wie Ihre IP-Adresse, Zeitpunkt, angeforderte URL, HTTP-Status und den vom Browser
                            übermittelten User-Agent. Sofern Ihr Browser einen Referrer mitsendet, kann auch dieser
                            verarbeitet werden. Vercel kann technische Angaben in Zugriffs- und Fehlerprotokollen erfassen.
                        </p>
                        <p>
                            Die Verarbeitung dient der Auslieferung der Website, der Fehlerdiagnose und der Abwehr von
                            Missbrauch. Rechtsgrundlage ist Art. 6 Abs. 1 Buchst. f DSGVO. Unser berechtigtes Interesse
                            liegt im sicheren und zuverlässigen Betrieb. Die Verfügbarkeit von Protokollen richtet sich
                            nach der für das Hostingkonto geltenden Aufbewahrung. Im Störungs- oder Missbrauchsfall kann eine
                            längere Verarbeitung erforderlich sein, bis der Vorfall abgeklärt ist oder Rechtsansprüche
                            bearbeitet sind. Die Verbindung zur Website wird über HTTPS (TLS) verschlüsselt.
                        </p>
                    </section>
                    <section className={sectionStyle}>
                        <h2 className={headingStyle}>3. Kontaktformular, E-Mail und Telefon</h2>
                        <p>
                            Im Kontaktformular verarbeiten wir Ihren Namen, Ihre E-Mail-Adresse, Ihre Nachricht und
                            optional Ihre Firmenangabe. Name, E-Mail-Adresse und Nachricht sind für die Bearbeitung über
                            das Formular erforderlich. Alternativ erreichen Sie uns per E-Mail oder telefonisch.
                            Bei E-Mails erhalten wir die Absenderadresse, technische Nachrichteninformationen und Ihre
                            Inhalte. Bei Anrufen verarbeiten wir die mitgeteilten Angaben und die Rufnummer, soweit sie
                            übermittelt wird, sowie bei Bedarf Gesprächsnotizen zur Bearbeitung Ihres Anliegens.
                        </p>
                        <p>
                            Das Formular übermittelt die Angaben über die Website serverseitig an Resend, Inc. zum Versand
                            an unser Kontaktpostfach. Die eingehende E-Mail-Zustellung für unsere Domain läuft über
                            die Mailserver von IONOS. Telekommunikationsanbieter können bei telefonischer Kontaktaufnahme
                            Verbindungsdaten verarbeiten. Das Formular führt keine eigene Nachrichtendatenbank.
                        </p>
                        <p>
                            Wir verarbeiten die Daten zur Bearbeitung Ihrer Nachricht und etwaiger Rückfragen.
                            Bei Anfragen zu vorvertraglichen Maßnahmen auf Ihren Wunsch oder zu einem Vertrag mit Ihnen
                            gilt Art. 6 Abs. 1 Buchst. b DSGVO. Für sonstige Anfragen und geschäftliche Kommunikation mit
                            Kontaktpersonen gilt Art. 6 Abs. 1 Buchst. f DSGVO. Unser berechtigtes Interesse liegt darin,
                            Anfragen zu beantworten und die Kommunikation nachvollziehbar zu bearbeiten.
                            Soweit gesetzliche Aufbewahrungspflichten greifen, gilt Art. 6 Abs. 1 Buchst. c DSGVO.
                        </p>
                        <p>
                            Zum Schutz vor Formularmissbrauch werden abgeleitete, mit einem Schlüssel erzeugte IP-Kennwerte
                            und Anfragezähler befristet im Arbeitsspeicher der Serverfunktion verarbeitet. Ein Zeitfenster
                            gilt zehn Minuten. Abgelaufene Einträge werden bei einer späteren Verarbeitung entfernt,
                            bei einem Neustart der Serverfunktion gehen die Einträge verloren. Rechtsgrundlage ist
                            Art. 6 Abs. 1 Buchst. f DSGVO. Unser berechtigtes Interesse ist der Schutz des Formulars und
                            des Postfachs vor automatisierten Anfragen.
                        </p>
                        <p>
                            Wir bewahren Anfragen auf, solange dies zur Bearbeitung und für erwartbare Rückfragen erforderlich
                            ist. Bestehen handels- oder steuerrechtliche Aufbewahrungspflichten oder benötigen wir Unterlagen
                            zur Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen, richtet sich die Speicherdauer
                            nach der jeweiligen Pflicht oder dem konkreten Anspruch. Beim Versanddienst richtet sich
                            die Verfügbarkeit von Versanddaten nach den für das Konto geltenden Einstellungen und Fristen.
                        </p>
                    </section>
                    <section className={sectionStyle}>
                        <h2 className={headingStyle}>4. Angaben aus anderen Quellen</h2>
                        <p>
                            Wenn ein Unternehmen oder eine anfragende Person uns eine weitere Kontaktperson nennt,
                            können uns Name, geschäftliche Kontaktdaten, Funktion und der Bezug zum Anliegen aus dieser
                            Mitteilung vorliegen. Wir nutzen diese Daten bei Bedarf zur Bearbeitung des Vorgangs.
                            Grundlage ist Art. 6 Abs. 1 Buchst. f DSGVO. Unser berechtigtes Interesse liegt in der
                            Klärung und Abwicklung des Anliegens. Für Empfänger und Speicherdauer gelten die Angaben
                            zur Kontaktkommunikation. Soweit Art. 14 DSGVO eine individuelle Information verlangt,
                            erfolgt sie innerhalb der gesetzlichen Fristen.
                        </p>
                    </section>
                    <section className={sectionStyle}>
                        <h2 className={headingStyle}>5. Empfänger und Verarbeitung außerhalb der EU</h2>
                        <p>
                            Zugriff auf Anfragen hat der Verantwortliche. Für Hosting und Versand setzen wir Vercel und
                            Resend sowie für die Mailzustellung IONOS ein. Soweit dies gesetzlich vorgeschrieben oder
                            zur Wahrnehmung von Rechtsansprüchen erforderlich ist, können zuständige Behörden,
                            Gerichte oder beruflich zur Verschwiegenheit verpflichtete Berater Daten erhalten.
                        </p>
                        <p>
                            Bei Vercel und Resend kommen Verarbeitungen in den USA in Betracht. Beide Anbieter beschreiben
                            in ihren Datenschutzvereinbarungen EU-Standardvertragsklauseln für einschlägige Übermittlungen
                            gemäß Art. 46 Abs. 2 Buchst. c DSGVO. Für Empfänger mit gültiger, einschlägiger
                            Zertifizierung kann außerdem der Angemessenheitsbeschluss zum EU-US Data Privacy Framework
                            nach Art. 45 DSGVO einschlägig sein. Informationen zu Empfängern und eine Kopie der
                            gegebenenfalls einschlägigen Garantien können Sie über die oben genannte Adresse anfragen.
                        </p>
                        <ul className="list-disc space-y-2 pl-5">
                            <li><a href="https://vercel.com/legal/dpa" className={linkStyle}>Datenschutzvereinbarung von Vercel</a></li>
                            <li><a href="https://resend.com/legal/dpa" className={linkStyle}>Datenschutzvereinbarung von Resend</a></li>
                        </ul>
                    </section>
                    <section className={sectionStyle}>
                        <h2 className={headingStyle}>6. Cookies, lokale Ressourcen und externe Links</h2>
                        <p>
                            Wenn Sie optionale Statistik erlauben, zählt CXZ Insights (betrieben von CXZ-IT Solutions, ausgeliefert über Cloudflare) Seitenaufrufe auf ausgewählten öffentlichen Seiten. Die Auswertung speichert bis zu 30 Tage zusammengefasste Tageszahlen mit Seitenpfad, grober Geräteklasse und ausgewählten Herkunftsdomains. Abfrageparameter, URL-Fragmente und Formulareingaben werden nicht übertragen. Insights speichert keine Besucherkennung oder IP-Adresse in den Statistiken. Cloudflare verarbeitet technisch notwendige Verbindungsdaten beim Abruf. Ihre Auswahl wird für bis zu 180 Tage lokal im Browser gespeichert. Sie können sie jederzeit unten über „Datenschutz-Einstellungen“ ändern. Die Statistik erfolgt auf Grundlage Ihrer Einwilligung nach Art. 6 Abs. 1 Buchstabe a DSGVO. Weitere Informationen finden Sie in den
                            <a className={linkStyle} href="https://cxz-tools.cxz-it-solutions.workers.dev/de/insights/privacy">Datenschutzhinweisen von CXZ Insights</a>.
                        </p>
                        <p>
                            Die Links unter IT-News führen zu externen Websites. Erst beim Aufruf eines Links baut Ihr
                            Browser eine Verbindung zum jeweiligen Anbieter auf. Dort gelten dessen Datenschutzinformationen.
                        </p>
                    </section>
                    <section className={sectionStyle}>
                        <h2 className={headingStyle}>7. Ihre Rechte und Beschwerdemöglichkeit</h2>
                        <p>
                            Sie haben unter den gesetzlichen Voraussetzungen das Recht auf Auskunft (Art. 15 DSGVO),
                            Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18)
                            und Datenübertragbarkeit (Art. 20). Soweit eine Verarbeitung auf einer Einwilligung
                            beruht, können Sie diese nach Art. 7 Abs. 3 DSGVO jederzeit mit Wirkung für die Zukunft
                            widerrufen. Die Rechtmäßigkeit der vorherigen Verarbeitung bleibt unberührt.
                        </p>
                        <p className="rounded-xl border border-yellow-500/30 bg-yellow-500/5 p-4">
                            <strong className="text-yellow-300">Widerspruch nach Art. 21 DSGVO.</strong>{" "}
                            Soweit wir Daten auf Grundlage von Art. 6 Abs. 1 Buchst. f DSGVO verarbeiten, können Sie
                            aus Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit widersprechen.
                            Einer Verarbeitung für Direktwerbung können Sie jederzeit ohne Begründung widersprechen.
                        </p>
                        <p>
                            Nach Art. 77 DSGVO können Sie sich bei einer Datenschutzaufsichtsbehörde beschweren, insbesondere
                            am Ort Ihres gewöhnlichen Aufenthalts, Ihres Arbeitsplatzes oder des mutmaßlichen Verstoßes.
                            Die für unseren Sitz zuständige Aufsichtsbehörde ist der{" "}
                            <a href="https://www.datenschutz.rlp.de/service/kontakt" className={linkStyle}>
                                Landesbeauftragte für den Datenschutz und die Informationsfreiheit Rheinland-Pfalz
                            </a>.
                        </p>
                        <address className="not-italic">
                            Hintere Bleiche 34, 55116 Mainz<br />
                            <a className={linkStyle} href="tel:+49613189200">+49 6131 8920-0</a><br />
                            <a className={linkStyle} href="mailto:poststelle@datenschutz.rlp.de">poststelle@datenschutz.rlp.de</a>
                        </address>
                    </section>
                </motion.div>
            </div>
        </main>
    );
}
