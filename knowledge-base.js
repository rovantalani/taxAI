// Mock RAG Knowledge Base - Tax Document Chunks
// This simulates a vector database with German tax regulations

const KNOWLEDGE_BASE = [
    {
        id: 1,
        topic: "VAT reverse charge",
        keywords: ["vat", "reverse charge", "umkehrung", "steuerschuldnerschaft", "umsatzsteuer", "13b"],
        content: "§ 13b UStG (Reverse Charge): Bei bestimmten Leistungen wird die Steuerschuld vom Leistungsempfänger geschuldet. Dies gilt insbesondere für Bauleistungen, Gebäudereinigungsleistungen und grenzüberschreitende Dienstleistungen innerhalb der EU. Der Leistungsempfänger muss die Umsatzsteuer selbst berechnen und an das Finanzamt abführen.",
        source: "§ 13b UStG"
    },
    {
        id: 2,
        topic: "Corporate tax rates",
        keywords: ["corporate tax", "körperschaftsteuer", "kst", "tax rate", "steuersatz", "23"],
        content: "§ 23 KStG: Die Körperschaftsteuer beträgt einheitlich 15% des zu versteuernden Einkommens. Zusätzlich wird der Solidaritätszuschlag von 5,5% auf die Körperschaftsteuer erhoben. Die effektive Steuerbelastung beträgt somit ca. 15,825%.",
        source: "§ 23 KStG"
    },
    {
        id: 3,
        topic: "Input tax deduction",
        keywords: ["vorsteuerabzug", "input tax", "deduction", "abzug", "15"],
        content: "§ 15 UStG (Vorsteuerabzug): Unternehmer können die in Rechnungen ausgewiesene Umsatzsteuer als Vorsteuer abziehen. Voraussetzungen: ordnungsgemäße Rechnung nach § 14 UStG, Leistung für das Unternehmen, Leistungsempfänger muss Unternehmer sein. Der Vorsteuerabzug ist ausgeschlossen bei steuerfreien Umsätzen ohne Vorsteuerabzug (§ 15 Abs. 2 UStG).",
        source: "§ 15 UStG"
    },
    {
        id: 4,
        topic: "Transfer pricing",
        keywords: ["transfer pricing", "verrechnungspreise", "fremdvergleich", "dealing", "astg"],
        content: "§ 1 AStG: Verrechnungspreise zwischen verbundenen Unternehmen müssen dem Fremdvergleichsgrundsatz entsprechen. Die Preise müssen so gestaltet sein, als ob sie zwischen voneinander unabhängigen Dritten vereinbart worden wären. Dokumentationspflichten bestehen ab bestimmten Schwellenwerten gemäß § 90 Abs. 3 AO.",
        source: "§ 1 AStG"
    },
    {
        id: 5,
        topic: "Depreciation",
        keywords: ["depreciation", "abschreibung", "afa", "nutzungsdauer", "amortization", "7"],
        content: "§ 7 EStG (Absetzung für Abnutzung): Wirtschaftsgüter des Anlagevermögens können linear oder degressiv abgeschrieben werden. Die Nutzungsdauer richtet sich nach den AfA-Tabellen des BMF. Geringwertige Wirtschaftsgüter bis 800€ können sofort abgeschrieben werden (§ 6 Abs. 2 EStG).",
        source: "§ 7 EStG"
    },
    {
        id: 6,
        topic: "Tax return deadlines",
        keywords: ["deadline", "frist", "steuererklärung", "abgabe", "filing", "149"],
        content: "§ 149 AO: Die Steuererklärung ist grundsätzlich bis zum 31. Juli des Folgejahres abzugeben. Bei Beratung durch Steuerberater verlängert sich die Frist bis zum letzten Februartag des übernächsten Jahres. Verspätete Abgabe kann zu Verspätungszuschlägen führen (§ 152 AO).",
        source: "§ 149 AO"
    },
    {
        id: 7,
        topic: "EU intra-community supply",
        keywords: ["innergemeinschaftlich", "eu", "cross-border", "grenzüberschreitend", "lieferung", "6a"],
        content: "§ 4 Nr. 1b UStG und § 6a UStG: Innergemeinschaftliche Lieferungen sind steuerfrei, wenn der Gegenstand in einen anderen EU-Mitgliedstaat befördert wird und der Abnehmer Unternehmer ist. Die USt-IdNr. des Abnehmers muss überprüft werden. Der Nachweis der Beförderung ist zwingend erforderlich.",
        source: "§ 4 Nr. 1b, § 6a UStG"
    },
    {
        id: 8,
        topic: "Business expenses",
        keywords: ["betriebsausgaben", "business expenses", "abzugsfähig", "deductible", "4"],
        content: "§ 4 Abs. 4 EStG: Betriebsausgaben sind alle Aufwendungen, die durch den Betrieb veranlasst sind. Nicht abzugsfähig sind insbesondere: Geschenke über 35€, Bewirtungsaufwendungen zu mehr als 70%, Geldbußen und Ordnungsgelder. Gemischte Aufwendungen müssen aufgeteilt werden.",
        source: "§ 4 Abs. 4 EStG"
    }
];

// Simple keyword-based retrieval (Mock RAG)
function retrieveRelevantContext(query) {
    const queryLower = query.toLowerCase();
    const matches = [];

    for (const doc of KNOWLEDGE_BASE) {
        // Check if any keyword matches
        const hasMatch = doc.keywords.some(keyword =>
            queryLower.includes(keyword.toLowerCase())
        );

        if (hasMatch) {
            matches.push(doc);
        }
    }

    // Return top 2 most relevant documents
    return matches.slice(0, 2);
}