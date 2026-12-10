"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

const config = "=0nI98GZ4NGaaBTc2EkNDZ3NyUFUil2UzEjcSVDNwUmayZncNpXWNdEWalUcYZnI6ISeltmIsIiI6ISawFmIsISZk5Cdp1ie4NmLlR3btVmciojI5FGblJnIsISZk5Cdp1ie4NmLlR3btVmciojI0N3boJye";

export default function ServerConfig() {
    const [copied, setCopied] = useState(false);
    const [failed, setFailed] = useState(false);
    async function copy() {
        try {
            await navigator.clipboard.writeText(config);
            setCopied(true);
            setFailed(false);
        } catch {
            setFailed(true);
        }
    }
    return (
        <div className="space-y-4 rounded-3xl border border-yellow-400/20 bg-yellow-400/[0.03] p-6 sm:p-8">
            <h2 className="text-2xl font-bold">Mit CXZ-IT verbinden</h2>
            <p className="text-gray-300">Kopieren Sie die Serverkonfiguration und öffnen Sie in RustDesk die Einstellungen → Netzwerk. Entsperren Sie die Netzwerkeinstellungen, wählen Sie „Serverkonfiguration importieren“ und anschließend „Übernehmen“.</p>
            <button type="button" className="btn-primary" onClick={copy}>{copied ? <Check size={18}/> : <Copy size={18}/>} {copied ? "Konfiguration kopiert" : "Serverkonfiguration kopieren"}</button>
            <p className="text-sm text-gray-400" role="status">{failed ? "Bitte kopieren Sie den Text unten manuell." : copied ? "Jetzt in RustDesk importieren." : "Die Konfiguration enthält nur die Serveradresse und den öffentlichen Schlüssel, kein Passwort."}</p>
            <details open={failed || undefined} className="text-sm text-gray-300">
                <summary className="cursor-pointer">Konfiguration manuell kopieren</summary>
                <textarea aria-label="Öffentliche RustDesk-Serverkonfiguration" readOnly value={config} rows={4} className="mt-3 w-full rounded-xl border border-white/10 bg-black p-3 font-mono text-xs text-gray-200" onFocus={e=>e.currentTarget.select()}/>
            </details>
            <p className="text-sm text-gray-400">Prüfen Sie vor der Verbindung, dass der ID-Server <strong className="text-white">remote.cxz-it.de</strong> lautet und RustDesk „Bereit“ anzeigt. Teilen Sie Ihre ID nur direkt mit CXZ-IT.</p>
        </div>
    );
}
