import { useState, useEffect, useRef } from "react";

const C = {
  bg: "#0D0F14",
  surface: "#13161D",
  surfaceAlt: "#181C25",
  border: "#232838",
  borderLight: "#2E3548",
  accent: "#4F7CFF",
  accentDim: "#1E2E5E",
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

// ─── SCENARI ─────────────────────────────────────────────────────────────────
const SCENARIOS = {
  prenotazione: {
    label: "Prenotazione",
    color: C.accent,
    bg: C.accentDim,
    icon: "📋",
    steps: [
      { id: "ivr", type: "system", label: "IVR", text: "L'utente seleziona il tasto 2. Il sistema riproduce il messaggio GDPR e attiva Tanja.", note: null },
      { id: "t1", type: "bot", label: "Tanja", text: "Buongiorno, sono Tanja, il bot del Call Center sanitario del Friuli Venezia Giulia. Come posso aiutarla? Può dire INFORMAZIONE, PRENOTAZIONE, SPOSTAMENTO o CANCELLAZIONE.", note: "Intent detection in linguaggio naturale — non solo keyword esatte" },
      { id: "u1", type: "user", label: "Utente", text: "Vorrei prenotare una visita.", note: null },
      { id: "t2", type: "bot", label: "Tanja", text: "Per velocizzare la prenotazione ho bisogno di identificarla. Può dirmi cognome, nome e data di nascita? Li può dire insieme se preferisce.", note: "LLM raccoglie più campi in un solo turno — vs IVR: 3 domande separate con conferma individuale" },
      { id: "u2", type: "user", label: "Utente", text: "Rossi Mario, primo gennaio duemila.", note: null },
      { id: "t3", type: "bot", label: "Tanja", text: "Ho capito: Mario Rossi, nato il 1° gennaio 2000. È corretto?", note: "Riepilogo naturale di tutti i campi in un colpo solo — vs IVR: conferma campo per campo" },
      { id: "u3", type: "user", label: "Utente", text: "Sì.", note: null },
      { id: "t4", type: "bot", label: "Tanja", text: "Ha con sé il numero di ricetta elettronica — il codice tra gli asterischi in alto a destra della ricetta?", note: "NRE richiesto solo per PRENOTAZIONE. Se assente si procede senza." },
      { id: "u4", type: "user", label: "Utente", text: "Sì, zero diciotto tre cinque nove nove nove nove nove nove.", note: null },
      { id: "t5", type: "bot", label: "Tanja", text: "Ho preso nota: NRE 01835999999. Corretto?", note: "Normalizzazione automatica cifre pronunciate → stringa numerica strutturata" },
      { id: "u5", type: "user", label: "Utente", text: "Sì, corretto.", note: null },
      { id: "t6", type: "bot", label: "Tanja", text: "Perfetto. La metto in comunicazione con un operatore. Le auguro una buona giornata.", note: null },
      { id: "sys2", type: "transfer", label: "Sistema", text: "Transfer → cruscotto operatore pre-popolato: Mario Rossi | 01/01/2000 | NRE: 01835999999 | Intent: PRENOTAZIONE", note: "Operatore verifica, non raccoglie. Tempo risparmiato stimato: 90–120 secondi per chiamata." },
    ]
  },
  spostamento: {
    label: "Spostamento",
    color: C.teal,
    bg: C.tealDim,
    icon: "🔄",
    steps: [
      { id: "ivr", type: "system", label: "IVR", text: "Utente seleziona tasto 2. Attivazione Tanja post-GDPR.", note: null },
      { id: "t1", type: "bot", label: "Tanja", text: "Buongiorno, sono Tanja. Come posso aiutarla?", note: null },
      { id: "u1", type: "user", label: "Utente", text: "Devo spostare un appuntamento.", note: null },
      { id: "t2", type: "bot", label: "Tanja", text: "Certo. Cognome, nome e data di nascita, per favore. Può dirli insieme.", note: "Raccolta multi-campo — LLM estrae i 3 dati da una risposta libera" },
      { id: "u2", type: "user", label: "Utente", text: "Bianchi Anna, quindici marzo millenovecentosettanta.", note: null },
      { id: "t3", type: "bot", label: "Tanja", text: "Ho capito: Anna Bianchi, nata il 15 marzo 1970. Corretto?", note: null },
      { id: "u3", type: "user", label: "Utente", text: "Sì.", note: null },
      { id: "t4", type: "bot", label: "Tanja", text: "Perfetto. La metto in comunicazione con un operatore per lo spostamento. Buona giornata.", note: "NRE non richiesto per spostamento — flusso più corto di 2 turni" },
      { id: "sys2", type: "transfer", label: "Sistema", text: "Transfer → cruscotto: Anna Bianchi | 15/03/1970 | Intent: SPOSTAMENTO", note: null },
    ]
  },
  cancellazione: {
    label: "Cancellazione",
    color: C.amber,
    bg: C.amberDim,
    icon: "❌",
    steps: [
      { id: "ivr", type: "system", label: "IVR", text: "Utente seleziona tasto 9. IVR informa: anticipo minimo 3 giorni richiesto. Attivazione Tanja.", note: null },
      { id: "t1", type: "bot", label: "Tanja", text: "Buongiorno, sono Tanja. Per procedere ho bisogno del numero di prenotazione che trova sul promemoria. Me lo può leggere?", note: "Tasto 9: il codice prenotazione viene richiesto prima dei dati anagrafici" },
      { id: "u1", type: "user", label: "Utente", text: "Cinque sette nove due tre tre.", note: null },
      { id: "t2", type: "bot", label: "Tanja", text: "Ho il numero 579233. Corretto?", note: "Normalizzazione numero pronunciato → stringa strutturata" },
      { id: "u2", type: "user", label: "Utente", text: "Sì.", note: null },
      { id: "t3", type: "bot", label: "Tanja", text: "Grazie. Cognome, nome e data di nascita?", note: null },
      { id: "u3", type: "user", label: "Utente", text: "Verdi Giuseppe, diciassette agosto duemilaquattro.", note: null },
      { id: "t4", type: "bot", label: "Tanja", text: "Ho capito: Giuseppe Verdi, nato il 17 agosto 2004. Corretto?", note: null },
      { id: "u4", type: "user", label: "Utente", text: "Sì, esatto.", note: null },
      { id: "t5", type: "bot", label: "Tanja", text: "Procederò con la cancellazione della prenotazione 579233. Se non fosse possibile automaticamente, sarà contattato entro il primo giorno lavorativo. Buona giornata.", note: "Cancellazione automatica via SDAWEB. Fallback: notifica operatore." },
      { id: "sys2", type: "transfer", label: "Sistema", text: "Invio SDAWEB: Giuseppe Verdi | 17/08/2004 | Codice: 579233 | Intent: CANCELLAZIONE AUTOMATICA", note: null },
    ]
  },
  eccezione: {
    label: "Escalation operatore",
    color: C.red,
    bg: C.redDim,
    icon: "⚡",
    steps: [
      { id: "ivr", type: "system", label: "IVR", text: "Utente seleziona tasto 2. Attivazione Tanja.", note: null },
      { id: "t1", type: "bot", label: "Tanja", text: "Buongiorno, sono Tanja. Come posso aiutarla?", note: null },
      { id: "u1", type: "user", label: "Utente", text: "Non capisco, mi può aiutare?", note: null },
      { id: "t2", type: "bot", label: "Tanja", text: "Certamente. Può dirmi se ha bisogno di un'informazione, di fare una prenotazione, spostarla o cancellarla? In qualsiasi momento può dire «operatore» se preferisce parlare con una persona.", note: "LLM rileva intent ambiguo e riformula senza ripetere meccanicamente la stessa frase" },
      { id: "u2", type: "user", label: "Utente", text: "[silenzio — timeout 7 secondi]", note: null },
      { id: "t3", type: "bot", label: "Tanja", text: "Non riesco a sentirla. Può ripetermi cosa desidera fare? Oppure dica «operatore» per essere trasferito a una persona.", note: "Secondo tentativo con riformulazione semplificata. Tentativo 2 di 3." },
      { id: "u3", type: "user", label: "Utente", text: "[silenzio]", note: null },
      { id: "t4", type: "bot", label: "Tanja", text: "Non riesco a procedere. La trasferisco ora a un operatore. Rimanga in linea.", note: "Dopo 3 fallimenti: escalation automatica. Cruscotto include nota 'identificazione non completata'." },
      { id: "sys2", type: "transfer", label: "Sistema", text: "Transfer → operatore. Cruscotto: dati vuoti | Motivo escalation: timeout ripetuto | Turni: 3", note: null },
    ]
  }
};

// ─── TIPI DI STEP ─────────────────────────────────────────────────────────────
const TYPE_CFG = {
  bot:      { color: C.accent,  bg: C.accentDim, icon: "🤖", label: "Bot" },
  user:     { color: C.green,   bg: C.greenDim,  icon: "👤", label: "Utente" },
  system:   { color: C.amber,   bg: C.amberDim,  icon: "⚙",  label: "Sistema" },
  transfer: { color: C.teal,    bg: C.tealDim,   icon: "↗",  label: "Transfer" },
};

// ─── BUBBLE COMPONENTE ────────────────────────────────────────────────────────
const Bubble = ({ step, visible, active, onClick, idx }) => {
  const cfg = TYPE_CFG[step.type];
  const isRight = step.type === "user";

  return (
    <div
      onClick={onClick}
      style={{
        display: "flex",
        flexDirection: isRight ? "row-reverse" : "row",
        alignItems: "flex-start",
        gap: 10,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : `translateY(${isRight ? -8 : 8}px)`,
        transition: `opacity 0.35s ease ${idx * 0.05}s, transform 0.35s ease ${idx * 0.05}s`,
        cursor: step.note ? "pointer" : "default",
        marginBottom: 10,
      }}
    >
      {/* Avatar */}
      <div style={{
        width: 32, height: 32, borderRadius: "50%",
        background: cfg.bg,
        border: `1.5px solid ${active ? cfg.color : cfg.color + "55"}`,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 13, flexShrink: 0,
        transition: "border-color 0.2s",
        boxShadow: active ? `0 0 0 3px ${cfg.color}22` : "none",
      }}>
        {cfg.icon}
      </div>

      {/* Bubble */}
      <div style={{ maxWidth: "72%", minWidth: 60 }}>
        <div style={{
          fontSize: 10, color: cfg.color, fontWeight: 600,
          textTransform: "uppercase", letterSpacing: "0.07em",
          marginBottom: 4,
          textAlign: isRight ? "right" : "left",
        }}>{step.label}</div>
        <div style={{
          background: step.type === "system" || step.type === "transfer"
            ? "transparent"
            : step.type === "user" ? C.surfaceAlt : C.surface,
          border: `1px solid ${active ? cfg.color + "88" : cfg.color + "33"}`,
          borderRadius: step.type === "user"
            ? "16px 4px 16px 16px"
            : step.type === "system" || step.type === "transfer"
            ? "8px" : "4px 16px 16px 16px",
          padding: step.type === "system" || step.type === "transfer" ? "6px 12px" : "10px 14px",
          transition: "border-color 0.2s",
          borderLeft: (step.type === "system" || step.type === "transfer") ? `3px solid ${cfg.color}` : undefined,
        }}>
          <span style={{
            fontSize: step.type === "system" || step.type === "transfer" ? 11 : 13,
            color: step.type === "system" || step.type === "transfer" ? cfg.color : C.textPrimary,
            lineHeight: 1.55,
            fontStyle: step.type === "system" || step.type === "transfer" ? "italic" : "normal",
          }}>{step.text}</span>
          {step.note && (
            <div style={{ marginTop: 6, display: "flex", alignItems: "center", gap: 4 }}>
              <span style={{ fontSize: 10, color: C.teal }}>▸ nota LLM</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ─── NOTA PANEL ───────────────────────────────────────────────────────────────
const NotePanel = ({ step }) => {
  if (!step?.note) return null;
  const cfg = TYPE_CFG[step.type];
  return (
    <div style={{
      background: C.tealDim,
      border: `1px solid ${C.teal}44`,
      borderLeft: `3px solid ${C.teal}`,
      borderRadius: 8,
      padding: "12px 16px",
      marginTop: 4,
    }}>
      <div style={{ fontSize: 10, color: C.teal, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>
        Nota tecnica LLM
      </div>
      <div style={{ fontSize: 12, color: C.textSecondary, lineHeight: 1.6 }}>{step.note}</div>
    </div>
  );
};

// ─── STATS BAR ────────────────────────────────────────────────────────────────
const StatsBar = ({ scenario }) => {
  const steps = scenario.steps;
  const botTurns = steps.filter(s => s.type === "bot").length;
  const userTurns = steps.filter(s => s.type === "user").length;
  const total = steps.length;
  const ivrTotal = scenario.label === "Prenotazione" ? 18 : scenario.label === "Spostamento" ? 12 : scenario.label === "Cancellazione" ? 16 : 8;
  const saving = ivrTotal - total;

  return (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
      {[
        { label: "Turni totali", value: total, color: scenario.color },
        { label: "Bot", value: botTurns, color: C.accent },
        { label: "Utente", value: userTurns, color: C.green },
        { label: "vs IVR", value: `-${saving} turni`, color: C.teal },
      ].map(({ label, value, color }) => (
        <div key={label} style={{
          background: C.surface, border: `1px solid ${C.border}`,
          borderRadius: 8, padding: "8px 14px",
          display: "flex", flexDirection: "column", gap: 2,
        }}>
          <span style={{ fontSize: 10, color: C.textMuted, textTransform: "uppercase", letterSpacing: "0.07em" }}>{label}</span>
          <span style={{ fontSize: 16, fontWeight: 700, color, fontFamily: "'Syne', sans-serif" }}>{value}</span>
        </div>
      ))}
    </div>
  );
};

// ─── PROGRESS BAR ─────────────────────────────────────────────────────────────
const ProgressBar = ({ current, total, color }) => (
  <div style={{ marginBottom: 16 }}>
    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
      <span style={{ fontSize: 10, color: C.textMuted }}>Progresso conversazione</span>
      <span style={{ fontSize: 10, color }}>Turno {current} / {total}</span>
    </div>
    <div style={{ height: 3, background: C.border, borderRadius: 4, overflow: "hidden" }}>
      <div style={{
        height: "100%", borderRadius: 4,
        background: color,
        width: `${(current / total) * 100}%`,
        transition: "width 0.4s ease",
      }} />
    </div>
    {/* step dots */}
    <div style={{ display: "flex", gap: 4, marginTop: 8 }}>
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} style={{
          flex: 1, height: 4, borderRadius: 2,
          background: i < current ? color : C.border,
          transition: "background 0.3s ease",
        }} />
      ))}
    </div>
  </div>
);

// ─── MAIN COMPONENT ───────────────────────────────────────────────────────────
export default function FlowPlayer() {
  const [activeScenario, setActiveScenario] = useState("prenotazione");
  const [visibleCount, setVisibleCount] = useState(0);
  const [selectedStep, setSelectedStep] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const playRef = useRef(null);
  const scrollRef = useRef(null);

  const scenario = SCENARIOS[activeScenario];
  const steps = scenario.steps;

  // Reset when scenario changes
  useEffect(() => {
    setVisibleCount(0);
    setSelectedStep(null);
    setIsPlaying(false);
    if (playRef.current) clearInterval(playRef.current);
  }, [activeScenario]);

  // Auto-play
  useEffect(() => {
    if (isPlaying) {
      playRef.current = setInterval(() => {
        setVisibleCount(prev => {
          if (prev >= steps.length) {
            setIsPlaying(false);
            clearInterval(playRef.current);
            return prev;
          }
          return prev + 1;
        });
      }, 900);
    }
    return () => clearInterval(playRef.current);
  }, [isPlaying, steps.length]);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
    }
  }, [visibleCount]);

  const handlePlay = () => {
    if (visibleCount >= steps.length) {
      setVisibleCount(0);
      setSelectedStep(null);
      setTimeout(() => setIsPlaying(true), 100);
    } else {
      setIsPlaying(!isPlaying);
    }
  };

  const handleStepForward = () => {
    if (visibleCount < steps.length) setVisibleCount(v => v + 1);
    setIsPlaying(false);
  };

  const handleStepBack = () => {
    if (visibleCount > 0) setVisibleCount(v => v - 1);
    setIsPlaying(false);
  };

  return (
    <section style={{ marginBottom: 40 }}>
      {/* Header */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 18, fontWeight: 700, color: C.textPrimary, fontFamily: "'Syne', sans-serif", marginBottom: 4 }}>
          🎙 Simulatore flusso conversazionale — Bot «Tanja»
        </div>
        <div style={{ fontSize: 12, color: C.textMuted }}>
          Architettura LLM vocale (Gemini 2.5 Flash) · clicca sulle bolle con "▸ nota LLM" per i dettagli tecnici
        </div>
      </div>

      {/* Scenario selector */}
      <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
        {Object.entries(SCENARIOS).map(([key, sc]) => (
          <button
            key={key}
            onClick={() => setActiveScenario(key)}
            style={{
              padding: "8px 16px",
              borderRadius: 20,
              border: `1.5px solid ${activeScenario === key ? sc.color : C.border}`,
              background: activeScenario === key ? sc.bg : "transparent",
              color: activeScenario === key ? sc.color : C.textMuted,
              fontSize: 13, fontWeight: activeScenario === key ? 700 : 400,
              cursor: "pointer",
              transition: "all 0.2s",
              fontFamily: "inherit",
              display: "flex", alignItems: "center", gap: 6,
            }}
          >
            <span>{sc.icon}</span> {sc.label}
          </button>
        ))}
      </div>

      {/* Stats */}
      <StatsBar scenario={scenario} />

      {/* Progress */}
      <ProgressBar current={visibleCount} total={steps.length} color={scenario.color} />

      {/* Main area */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 280px", gap: 16, alignItems: "start" }}>

        {/* Chat window */}
        <div style={{
          background: C.surface,
          border: `1px solid ${C.border}`,
          borderRadius: 12,
          overflow: "hidden",
        }}>
          {/* Window chrome */}
          <div style={{
            padding: "10px 16px",
            borderBottom: `1px solid ${C.border}`,
            display: "flex", alignItems: "center", gap: 10,
            background: C.surfaceAlt,
          }}>
            <div style={{ display: "flex", gap: 6 }}>
              {[C.red, C.amber, C.green].map(c => (
                <div key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c + "88" }} />
              ))}
            </div>
            <div style={{ fontSize: 11, color: C.textMuted, flex: 1 }}>
              CCCUP FVG · {scenario.label} · Chiamata simulata
            </div>
            <div style={{
              width: 8, height: 8, borderRadius: "50%",
              background: isPlaying ? C.green : C.border,
              boxShadow: isPlaying ? `0 0 6px ${C.green}` : "none",
              transition: "all 0.3s",
            }} />
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            style={{
              padding: "16px 14px",
              minHeight: 380,
              maxHeight: 480,
              overflowY: "auto",
              scrollbarWidth: "thin",
              scrollbarColor: `${C.border} transparent`,
            }}
          >
            {visibleCount === 0 && (
              <div style={{
                textAlign: "center", padding: "60px 20px",
                color: C.textMuted, fontSize: 13,
              }}>
                <div style={{ fontSize: 28, marginBottom: 12 }}>▶</div>
                Premi play per avviare la simulazione<br />
                <span style={{ fontSize: 11 }}>oppure usa i tasti step per avanzare manualmente</span>
              </div>
            )}
            {steps.slice(0, visibleCount).map((step, i) => (
              <Bubble
                key={step.id}
                step={step}
                visible={i < visibleCount}
                active={selectedStep?.id === step.id}
                onClick={() => step.note && setSelectedStep(selectedStep?.id === step.id ? null : step)}
                idx={i}
              />
            ))}
          </div>

          {/* Controls */}
          <div style={{
            padding: "12px 16px",
            borderTop: `1px solid ${C.border}`,
            display: "flex", alignItems: "center", gap: 10,
            background: C.surfaceAlt,
          }}>
            {/* Step back */}
            <button
              onClick={handleStepBack}
              disabled={visibleCount === 0}
              style={{
                width: 34, height: 34, borderRadius: "50%",
                border: `1px solid ${C.borderLight}`,
                background: "transparent",
                color: visibleCount === 0 ? C.textMuted : C.textSecondary,
                cursor: visibleCount === 0 ? "not-allowed" : "pointer",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 14,
              }}
            >◀</button>

            {/* Play/Pause */}
            <button
              onClick={handlePlay}
              style={{
                flex: 1, height: 36, borderRadius: 8,
                border: `1px solid ${scenario.color}66`,
                background: scenario.bg,
                color: scenario.color,
                cursor: "pointer",
                fontSize: 13, fontWeight: 700,
                display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                transition: "all 0.2s",
                fontFamily: "inherit",
              }}
            >
              {visibleCount >= steps.length
                ? "↺ Ricomincia"
                : isPlaying ? "⏸ Pausa" : visibleCount === 0 ? "▶ Avvia simulazione" : "▶ Continua"}
            </button>

            {/* Step forward */}
            <button
              onClick={handleStepForward}
              disabled={visibleCount >= steps.length}
              style={{
                width: 34, height: 34, borderRadius: "50%",
                border: `1px solid ${C.borderLight}`,
                background: "transparent",
                color: visibleCount >= steps.length ? C.textMuted : C.textSecondary,
                cursor: visibleCount >= steps.length ? "not-allowed" : "pointer",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 14,
              }}
            >▶</button>
          </div>
        </div>

        {/* Side panel */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>

          {/* Note LLM */}
          <div style={{
            background: C.surface,
            border: `1px solid ${C.border}`,
            borderRadius: 12,
            overflow: "hidden",
            minHeight: 160,
          }}>
            <div style={{
              padding: "10px 14px",
              borderBottom: `1px solid ${C.border}`,
              background: C.surfaceAlt,
              fontSize: 11, fontWeight: 700, color: C.teal,
              textTransform: "uppercase", letterSpacing: "0.08em",
            }}>Note tecnica LLM</div>
            <div style={{ padding: 14 }}>
              {selectedStep?.note ? (
                <>
                  <div style={{ fontSize: 10, color: C.textMuted, marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                    {TYPE_CFG[selectedStep.type].icon} {selectedStep.label}
                  </div>
                  <div style={{ fontSize: 12, color: C.textSecondary, lineHeight: 1.65 }}>{selectedStep.note}</div>
                </>
              ) : (
                <div style={{ fontSize: 12, color: C.textMuted, lineHeight: 1.6 }}>
                  Clicca su un messaggio con <span style={{ color: C.teal }}>▸ nota LLM</span> per vedere il dettaglio tecnico del comportamento del modello.
                </div>
              )}
            </div>
          </div>

          {/* Step index */}
          <div style={{
            background: C.surface,
            border: `1px solid ${C.border}`,
            borderRadius: 12,
            overflow: "hidden",
          }}>
            <div style={{
              padding: "10px 14px",
              borderBottom: `1px solid ${C.border}`,
              background: C.surfaceAlt,
              fontSize: 11, fontWeight: 700, color: C.textMuted,
              textTransform: "uppercase", letterSpacing: "0.08em",
            }}>Indice turni</div>
            <div style={{ padding: "8px 10px", maxHeight: 280, overflowY: "auto" }}>
              {steps.map((step, i) => {
                const cfg = TYPE_CFG[step.type];
                const isVisible = i < visibleCount;
                return (
                  <div
                    key={step.id}
                    onClick={() => { if (isVisible) { setVisibleCount(i + 1); setSelectedStep(step.note ? step : null); setIsPlaying(false); } }}
                    style={{
                      display: "flex", alignItems: "center", gap: 8,
                      padding: "5px 8px", borderRadius: 6,
                      opacity: isVisible ? 1 : 0.3,
                      cursor: isVisible ? "pointer" : "default",
                      background: i === visibleCount - 1 ? cfg.bg : "transparent",
                      transition: "all 0.2s",
                      marginBottom: 2,
                    }}
                  >
                    <div style={{
                      width: 6, height: 6, borderRadius: "50%",
                      background: isVisible ? cfg.color : C.border,
                      flexShrink: 0,
                    }} />
                    <span style={{ fontSize: 10, color: isVisible ? cfg.color : C.textMuted, fontWeight: 600, minWidth: 44 }}>{cfg.icon} {step.label}</span>
                    <span style={{ fontSize: 10, color: C.textMuted, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {step.text.slice(0, 28)}…
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* LLM vs IVR callout */}
          <div style={{
            background: C.tealDim,
            border: `1px solid ${C.teal}44`,
            borderRadius: 12,
            padding: "12px 14px",
          }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: C.teal, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>
              Differenziale LLM vs IVR
            </div>
            {[
              { label: "Raccolta dati", ivr: "Campo x campo", llm: "Multi-campo per turno" },
              { label: "Conferma", ivr: "Dopo ogni campo", llm: "Riepilogo finale unico" },
              { label: "Errori", ivr: "2 retry → transfer", llm: "3 retry adattivi" },
              { label: "Intent", ivr: "Keyword esatta", llm: "Semantico / libero" },
            ].map(({ label, ivr, llm }) => (
              <div key={label} style={{ marginBottom: 8, paddingBottom: 8, borderBottom: `1px solid ${C.teal}22` }}>
                <div style={{ fontSize: 10, color: C.teal, fontWeight: 700, marginBottom: 3 }}>{label}</div>
                <div style={{ display: "flex", gap: 6 }}>
                  <span style={{ fontSize: 10, color: C.textMuted, flex: 1 }}>❌ {ivr}</span>
                  <span style={{ fontSize: 10, color: C.teal, flex: 1 }}>✓ {llm}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
