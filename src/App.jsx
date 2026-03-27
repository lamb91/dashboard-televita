import { useState } from "react";
import FlowPlayer from "./FlowPlayer.jsx";

const colors = {
  bg: "#0D0F14",
  surface: "#13161D",
  surfaceAlt: "#181C25",
  border: "#232838",
  borderLight: "#2E3548",
  accent: "#4F7CFF",
  accentDim: "#1E2E5E",
  accentSoft: "#2A3F80",
  teal: "#2ECFC4",
  tealDim: "#0E3D3A",
  amber: "#F0A432",
  amberDim: "#3D2A0A",
  red: "#FF5C5C",
  redDim: "#3D1414",
  green: "#3DDC84",
  greenDim: "#0E3520",
  textPrimary: "#E8ECF8",
  textSecondary: "#8B95B0",
  textMuted: "#525D78",
};

const badge = (label, color, bg) => (
  <span style={{
    display: "inline-block",
    padding: "2px 10px",
    borderRadius: 20,
    fontSize: 11,
    fontWeight: 600,
    letterSpacing: "0.04em",
    color,
    background: bg,
    textTransform: "uppercase",
  }}>{label}</span>
);

// ─── RIASSUNTO CALL ───────────────────────────────────────────────────────────
const CallSummary = () => (
  <section style={{ marginBottom: 40 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
      <div style={{
        width: 36, height: 36, borderRadius: 8,
        background: colors.accentDim,
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={colors.accent} strokeWidth="1.8">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
        </svg>
      </div>
      <div>
        <div style={{ fontSize: 11, color: colors.textMuted, textTransform: "uppercase", letterSpacing: "0.08em" }}>Briefing interno · 26 marzo 2026</div>
        <div style={{ fontSize: 16, fontWeight: 600, color: colors.textPrimary, fontFamily: "'Syne', sans-serif" }}>Progetto Televita — Riattivazione voicebot CUP</div>
      </div>
    </div>

    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: 12, marginBottom: 24 }}>
      {[
        { label: "Durata call", value: "~10 min", sub: "Registrazione 26/03", color: colors.accent, bg: colors.accentDim },
        { label: "Priorità", value: "Alta", sub: "Deadline: lunedì", color: colors.amber, bg: colors.amberDim },
        { label: "Stato progetto", value: "Riattivato", sub: "Bloccato 2 anni da DPO", color: colors.green, bg: colors.greenDim },
        { label: "Deliverable", value: "Capitolato", sub: "Tecnico + flusso conv.", color: colors.teal, bg: colors.tealDim },
      ].map(({ label, value, sub, color, bg }) => (
        <div key={label} style={{
          background: colors.surface,
          border: `1px solid ${colors.border}`,
          borderRadius: 10,
          padding: "14px 16px",
        }}>
          <div style={{ fontSize: 11, color: colors.textMuted, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.06em" }}>{label}</div>
          <div style={{ fontSize: 20, fontWeight: 700, color, fontFamily: "'Syne', sans-serif", marginBottom: 2 }}>{value}</div>
          <div style={{ fontSize: 11, color: colors.textMuted }}>{sub}</div>
        </div>
      ))}
    </div>

    <div style={{
      background: colors.surface,
      border: `1px solid ${colors.border}`,
      borderRadius: 12,
      padding: "20px 24px",
    }}>
      <div style={{ fontSize: 12, fontWeight: 600, color: colors.textMuted, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 14 }}>Contesto progetto</div>
      <p style={{ color: colors.textSecondary, fontSize: 14, lineHeight: 1.7, margin: "0 0 12px" }}>
        <strong style={{ color: colors.textPrimary }}>Televita</strong> è un call center specializzato nella sanità, già cliente del sistema CL. Due anni fa ha vinto una gara per servizi di contact center sanitario includendo nell'offerta un voicebot Ellysse. Il progetto è rimasto bloccato per veto del <strong style={{ color: colors.textPrimary }}>DPO di Insiel</strong> (cliente finale). Ora il tema si riattiva: Alessandro vuole vendere, il cliente vuole attivare.
      </p>
      <p style={{ color: colors.textSecondary, fontSize: 14, lineHeight: 1.7, margin: 0 }}>
        Il bot (<strong style={{ color: colors.textPrimary }}>"Tania"</strong>) è un <strong style={{ color: colors.accent }}>voicebot di callback</strong> che raccoglie dati identificativi del paziente (nome, cognome, data di nascita, codice fiscale o NRE) prima di trasferire la chiamata all'operatore, riducendo i tempi di gestione e ottimizzando i costi del contact center.
      </p>
    </div>
  </section>
);

// ─── FLUSSO CONVERSAZIONALE ────────────────────────────────────────────────────
const flowSteps = [
  {
    id: "A", label: "Risposta automatica", type: "bot", color: colors.accent, bg: colors.accentDim,
    text: "«Buongiorno, sono Tania, il bot del call center. Per velocizzare la sua richiesta, le chiedo alcune informazioni.»",
    note: "Intro bot — nome Tania confermato dalla trascrizione",
    stato: "esistente",
  },
  {
    id: "B", label: "Raccolta nome e cognome", type: "bot", color: colors.accent, bg: colors.accentDim,
    text: "«Può dirmi il suo nome e cognome?» → Utente fornisce i dati → Conferma: «Ho capito [Nome Cognome], corretto?»",
    note: "Campo obbligatorio #1",
    stato: "esistente",
  },
  {
    id: "C", label: "Raccolta data di nascita", type: "bot", color: colors.accent, bg: colors.accentDim,
    text: "«Qual è la sua data di nascita?» → Validazione formato → Conferma",
    note: "Campo obbligatorio #2",
    stato: "esistente",
  },
  {
    id: "D", label: "Codice fiscale O NRE", type: "bot", color: colors.teal, bg: colors.tealDim,
    text: "«Ha il suo codice fiscale?» → Sì: acquisizione CF → No: «Ha il numero di ricetta elettronica (NRE)?» → Acquisizione NRE",
    note: "Biforcazione: CF alternativo a NRE",
    stato: "introdotto-bot",
  },
  {
    id: "E", label: "Riepilogo e conferma", type: "bot", color: colors.teal, bg: colors.tealDim,
    text: "Il bot riepiloga tutti i dati acquisiti e chiede conferma prima del trasferimento",
    note: "Validazione finale prima del passaggio",
    stato: "introdotto-bot",
  },
  {
    id: "F", label: "Trasferimento all'operatore", type: "transfer", color: colors.green, bg: colors.greenDim,
    text: "Dati pre-popolati nel cruscotto dell'operatore. L'operatore vede nome, cognome, data di nascita, CF/NRE senza doverli richiedere. Eventuale controllo di correttezza.",
    note: "L'operatore verifica, non raccoglie",
    stato: "introdotto-bot",
  },
];

const statoLegend = [
  { key: "esistente", label: "Flusso pre-esistente", color: colors.accent, bg: colors.accentDim },
  { key: "introdotto-bot", label: "Introdotto dal BOT", color: colors.teal, bg: colors.tealDim },
];

const FlowDiagram = () => (
  <section style={{ marginBottom: 40 }}>
    <SectionTitle icon="🔀" title="Flusso conversazionale — Bot «Tania»" sub="Voicebot di callback per acquisizione dati paziente" />

    <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
      {statoLegend.map(({ key, label, color, bg }) => (
        <div key={key} style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 12px", background: bg, borderRadius: 20, border: `1px solid ${color}33` }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: color }} />
          <span style={{ fontSize: 12, color, fontWeight: 600 }}>{label}</span>
        </div>
      ))}
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 12px", background: colors.amberDim, borderRadius: 20, border: `1px solid ${colors.amber}33` }}>
        <div style={{ width: 8, height: 8, borderRadius: "50%", background: colors.amber }} />
        <span style={{ fontSize: 12, color: colors.amber, fontWeight: 600 }}>Da rivedere nei contenuti</span>
      </div>
    </div>

    <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
      {flowSteps.map((step, i) => (
        <div key={step.id} style={{ display: "flex", gap: 16, alignItems: "stretch" }}>
          {/* Timeline */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 40, flexShrink: 0 }}>
            <div style={{
              width: 32, height: 32, borderRadius: "50%",
              background: step.bg,
              border: `2px solid ${step.color}`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 12, fontWeight: 700, color: step.color,
              fontFamily: "'Syne', sans-serif",
              flexShrink: 0,
              zIndex: 1,
            }}>{step.id}</div>
            {i < flowSteps.length - 1 && (
              <div style={{ width: 2, flex: 1, background: colors.border, minHeight: 16, margin: "4px 0" }} />
            )}
          </div>

          {/* Card */}
          <div style={{
            flex: 1,
            background: colors.surface,
            border: `1px solid ${step.color}44`,
            borderLeft: `3px solid ${step.color}`,
            borderRadius: 10,
            padding: "14px 16px",
            marginBottom: i < flowSteps.length - 1 ? 8 : 0,
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: step.color, fontFamily: "'Syne', sans-serif" }}>{step.label}</span>
              <span style={{
                fontSize: 10, fontWeight: 600, padding: "2px 8px", borderRadius: 20,
                background: step.bg, color: step.color,
                textTransform: "uppercase", letterSpacing: "0.06em",
              }}>
                {step.stato === "esistente" ? "pre-esistente" : "introdotto dal bot"}
              </span>
            </div>
            <div style={{ fontSize: 13, color: colors.textSecondary, lineHeight: 1.6, marginBottom: 6, fontStyle: "italic" }}>
              {step.text}
            </div>
            <div style={{ fontSize: 11, color: colors.textMuted, display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ color: colors.amber }}>↳</span> {step.note}
            </div>
          </div>
        </div>
      ))}
    </div>
  </section>
);

// ─── CAPITOLATO TECNICO ────────────────────────────────────────────────────────
const TechSpec = () => {
  const sections = [
    {
      title: "Architettura del sistema",
      icon: "⚙",
      color: colors.accent,
      items: [
        { label: "Tipo di bot", value: "Voicebot inbound — callback", status: "definito" },
        { label: "Piattaforma", value: "Ellysse / Maps Group", status: "definito" },
        { label: "LLM", value: "Da specificare nel capitolato", status: "todo" },
        { label: "TTS/STT", value: "Da specificare", status: "todo" },
        { label: "Integrazione cruscotto", value: "Pre-popolazione dati → operatore", status: "definito" },
        { label: "Cliente finale", value: "Insiel (tramite Televita)", status: "definito" },
      ],
    },
    {
      title: "Dati acquisiti dal bot",
      icon: "📋",
      color: colors.teal,
      items: [
        { label: "Nome e cognome", value: "Obbligatorio", status: "definito" },
        { label: "Data di nascita", value: "Obbligatorio", status: "definito" },
        { label: "Codice fiscale", value: "Opzionale (alternativo a NRE)", status: "definito" },
        { label: "NRE (N. ricetta elettronica)", value: "Opzionale (alternativo a CF)", status: "definito" },
        { label: "Motivo della chiamata", value: "Non in scope (fase attuale)", status: "escluso" },
      ],
    },
    {
      title: "Deliverable richiesti",
      icon: "📄",
      color: colors.amber,
      items: [
        { label: "Capitolato tecnico", value: "Dettaglio massimo — architettura, LLM, flussi", status: "todo" },
        { label: "Flusso conversazionale", value: "Visuale + testuale, professionale", status: "wip" },
        { label: "Scenari d'uso", value: "Casi nominale + eccezioni", status: "todo" },
        { label: "Differenze vs. stato attuale", value: "Evidenziare cosa introduce il BOT", status: "critico" },
        { label: "Documento di progetto", value: "Template già disponibile (Le regole del gioco)", status: "wip" },
      ],
    },
    {
      title: "Vincoli e note critiche",
      icon: "⚠",
      color: colors.red,
      items: [
        { label: "DPO Insiel", value: "Ha bloccato il progetto in passato — interlocutore scomodo", status: "critico" },
        { label: "Presentazione", value: "Deve essere impeccabile — non il file Word grezzo", status: "critico" },
        { label: "Contenuti flusso", value: "Struttura confermata, testi da rivedere", status: "wip" },
        { label: "Deadline", value: "Entro lunedì — qualcosa di concreto domani", status: "critico" },
        { label: "Privacy / GDPR", value: "Da dettagliare nel capitolato per superare DPO", status: "todo" },
      ],
    },
  ];

  const statusCfg = {
    definito: { label: "Definito", color: colors.green, bg: colors.greenDim },
    todo: { label: "Da fare", color: colors.textMuted, bg: colors.surfaceAlt },
    wip: { label: "In corso", color: colors.amber, bg: colors.amberDim },
    critico: { label: "Critico", color: colors.red, bg: colors.redDim },
    escluso: { label: "Escluso", color: colors.textMuted, bg: colors.surfaceAlt },
  };

  return (
    <section style={{ marginBottom: 40 }}>
      <SectionTitle icon="📑" title="Capitolato tecnico — stato attuale" sub="Elementi da includere nel documento finale" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 16 }}>
        {sections.map(({ title, icon, color, items }) => (
          <div key={title} style={{
            background: colors.surface,
            border: `1px solid ${colors.border}`,
            borderTop: `3px solid ${color}`,
            borderRadius: 10,
            padding: "18px 20px",
          }}>
            <div style={{ fontSize: 13, fontWeight: 700, color, fontFamily: "'Syne', sans-serif", marginBottom: 14, display: "flex", alignItems: "center", gap: 8 }}>
              <span>{icon}</span> {title}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {items.map(({ label, value, status }) => {
                const cfg = statusCfg[status];
                return (
                  <div key={label} style={{
                    display: "flex", alignItems: "flex-start", justifyContent: "space-between",
                    gap: 12, padding: "8px 10px",
                    background: colors.surfaceAlt,
                    borderRadius: 6,
                    border: `1px solid ${colors.border}`,
                  }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 12, fontWeight: 600, color: colors.textPrimary, marginBottom: 2 }}>{label}</div>
                      <div style={{ fontSize: 11, color: colors.textSecondary }}>{value}</div>
                    </div>
                    <span style={{
                      fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 20,
                      background: cfg.bg, color: cfg.color,
                      textTransform: "uppercase", letterSpacing: "0.06em",
                      whiteSpace: "nowrap", flexShrink: 0,
                    }}>{cfg.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

// ─── PROSSIMI PASSI ────────────────────────────────────────────────────────────
const NextSteps = () => {
  const [checked, setChecked] = useState({});
  const steps = [
    { id: 1, who: "Marco", when: "Oggi", task: "Costruire struttura visuale del flusso conversazionale (diagramma + tabella)", priority: "alta" },
    { id: 2, who: "Marco", when: "Oggi", task: "Revisione contenuti testo bot (intro Tania, phrasing domande)", priority: "alta" },
    { id: 3, who: "Marco + Giovanni", when: "Domani", task: "Allinearsi su architettura tecnica: LLM, TTS, integrazione cruscotto", priority: "alta" },
    { id: 4, who: "Alessandro", when: "Domani", task: "Review deliverable intermedio — qualcosa di concreto prima di andare da Televita", priority: "media" },
    { id: 5, who: "Marco", when: "Lunedì", task: "Finalizzare capitolato tecnico completo con tutti gli elementi", priority: "alta" },
    { id: 6, who: "Team", when: "Lunedì", task: "Presentazione a Televita — Alessandro alla carica", priority: "alta" },
    { id: 7, who: "Marco", when: "Posticipato", task: "Analisi dati commerciali (rinviata — non prioritaria questa settimana)", priority: "bassa" },
  ];

  const priorityCfg = {
    alta: { color: colors.red, bg: colors.redDim, label: "Alta" },
    media: { color: colors.amber, bg: colors.amberDim, label: "Media" },
    bassa: { color: colors.textMuted, bg: colors.surfaceAlt, label: "Bassa" },
  };

  return (
    <section style={{ marginBottom: 40 }}>
      <SectionTitle icon="✅" title="Prossimi passi" sub="Azioni emerse dalla riunione · aggiornamento manuale" />
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {steps.map(step => {
          const cfg = priorityCfg[step.priority];
          const done = checked[step.id];
          return (
            <div
              key={step.id}
              onClick={() => setChecked(prev => ({ ...prev, [step.id]: !prev[step.id] }))}
              style={{
                display: "flex", alignItems: "center", gap: 14,
                padding: "12px 16px",
                background: done ? colors.surfaceAlt : colors.surface,
                border: `1px solid ${done ? colors.border : colors.borderLight}`,
                borderRadius: 8,
                cursor: "pointer",
                opacity: done ? 0.5 : 1,
                transition: "all 0.15s",
              }}
            >
              <div style={{
                width: 20, height: 20, borderRadius: 6,
                border: `1.5px solid ${done ? colors.green : colors.borderLight}`,
                background: done ? colors.greenDim : "transparent",
                display: "flex", alignItems: "center", justifyContent: "center",
                flexShrink: 0,
              }}>
                {done && <svg width="10" height="10" viewBox="0 0 12 12"><polyline points="2,6 5,9 10,3" fill="none" stroke={colors.green} strokeWidth="2" strokeLinecap="round" /></svg>}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{
                  fontSize: 13, fontWeight: 500, color: colors.textPrimary,
                  textDecoration: done ? "line-through" : "none",
                  marginBottom: 2,
                }}>{step.task}</div>
                <div style={{ fontSize: 11, color: colors.textMuted }}>
                  <span style={{ color: colors.accent }}>{step.who}</span> · {step.when}
                </div>
              </div>
              <span style={{
                fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 20,
                background: cfg.bg, color: cfg.color,
                textTransform: "uppercase", letterSpacing: "0.06em", flexShrink: 0,
              }}>{cfg.label}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
};

// ─── PARTECIPANTI ─────────────────────────────────────────────────────────────
const Participants = () => (
  <section style={{ marginBottom: 40 }}>
    <SectionTitle icon="👥" title="Partecipanti" sub="Stakeholder identificati nella call" />
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 12 }}>
      {[
        { name: "Alessandro", role: "Sales / Business owner", org: "Ellysse", note: "Vuole vendere — spinge per chiudere entro lunedì", color: colors.accent },
        { name: "Marco", role: "Conversational AI Specialist", org: "Ellysse", note: "Responsabile deliverable tecnici e flusso conversazionale", color: colors.teal },
        { name: "Giovanni", role: "Delivery / Matematica", org: "Ellysse", note: "Allineato su aspetti delivery e architettura", color: colors.amber },
        { name: "DPO Insiel", role: "Data Protection Officer", org: "Insiel", note: "Ha bloccato il progetto 2 anni fa — interlocutore critico", color: colors.red },
        { name: "Televita", role: "Cliente / Call center", org: "Sanità", note: "Ha vinto la gara, vuole attivare il voicebot", color: colors.green },
        { name: "Fabio", role: "Demo partner", org: "Ellysse", note: "Marco ha demo con lui — poi allineamento con Alessandro", color: colors.textMuted },
      ].map(({ name, role, org, note, color }) => (
        <div key={name} style={{
          background: colors.surface,
          border: `1px solid ${colors.border}`,
          borderRadius: 10,
          padding: "14px 16px",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
            <div style={{
              width: 32, height: 32, borderRadius: "50%",
              background: color + "22",
              border: `1.5px solid ${color}55`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 12, fontWeight: 700, color,
              fontFamily: "'Syne', sans-serif",
            }}>{name[0]}</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: colors.textPrimary }}>{name}</div>
              <div style={{ fontSize: 11, color }}>{org}</div>
            </div>
          </div>
          <div style={{ fontSize: 12, color: colors.textSecondary, marginBottom: 4 }}>{role}</div>
          <div style={{ fontSize: 11, color: colors.textMuted, borderTop: `1px solid ${colors.border}`, paddingTop: 8 }}>{note}</div>
        </div>
      ))}
    </div>
  </section>
);

// ─── SHARED COMPONENTS ────────────────────────────────────────────────────────
const SectionTitle = ({ icon, title, sub }) => (
  <div style={{ marginBottom: 16 }}>
    <div style={{ fontSize: 18, fontWeight: 700, color: colors.textPrimary, fontFamily: "'Syne', sans-serif", display: "flex", alignItems: "center", gap: 8 }}>
      <span style={{ fontSize: 16 }}>{icon}</span> {title}
    </div>
    {sub && <div style={{ fontSize: 12, color: colors.textMuted, marginTop: 2 }}>{sub}</div>}
  </div>
);

// ─── NAV ──────────────────────────────────────────────────────────────────────
const tabs = [
  { id: "summary", label: "Riassunto" },
  { id: "flow", label: "Simulatore flusso" },
  { id: "tech", label: "Capitolato tecnico" },
  { id: "steps", label: "Prossimi passi" },
  { id: "people", label: "Partecipanti" },
];

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [activeTab, setActiveTab] = useState("summary");

  return (
    <div style={{
      minHeight: "100vh",
      background: colors.bg,
      color: colors.textPrimary,
      fontFamily: "'DM Sans', sans-serif",
    }}>
      {/* Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::selection { background: ${colors.accentDim}; color: ${colors.accent}; }
        body { background: ${colors.bg}; }
      `}</style>

      {/* Header */}
      <header style={{
        borderBottom: `1px solid ${colors.border}`,
        padding: "0 40px",
        position: "sticky", top: 0, zIndex: 100,
        background: colors.bg + "F0",
        backdropFilter: "blur(12px)",
      }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 56 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{
              fontSize: 13, fontWeight: 700, color: colors.accent,
              fontFamily: "'Syne', sans-serif",
              letterSpacing: "0.04em",
            }}>ELLYSSE</div>
            <div style={{ width: 1, height: 16, background: colors.border }} />
            <div style={{ fontSize: 13, color: colors.textSecondary }}>Televita — Voicebot CUP</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: colors.amber }} />
            <span style={{ fontSize: 12, color: colors.amber }}>Deadline: lunedì</span>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", gap: 0 }}>
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: "10px 16px",
                background: "none",
                border: "none",
                borderBottom: `2px solid ${activeTab === tab.id ? colors.accent : "transparent"}`,
                color: activeTab === tab.id ? colors.accent : colors.textMuted,
                fontSize: 13,
                fontWeight: activeTab === tab.id ? 600 : 400,
                cursor: "pointer",
                transition: "all 0.15s",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      {/* Content */}
      <main style={{ maxWidth: 1100, margin: "0 auto", padding: "32px 40px" }}>
        {activeTab === "summary" && <CallSummary />}
        {activeTab === "flow" && <FlowPlayer />}
        {activeTab === "tech" && <TechSpec />}
        {activeTab === "steps" && <NextSteps />}
        {activeTab === "people" && <Participants />}
      </main>
    </div>
  );
}
