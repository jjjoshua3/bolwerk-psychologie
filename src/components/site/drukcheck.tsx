import { useId, useMemo, useState } from "react";
import type { ServiceId } from "@/components/site/types";

type Stance = "functioneert" | "uitval" | "organisatie";

const SIGNALS = [
  {
    id: "energie",
    kicker: "01  Belasting",
    question: "Hoeveel energie kost je werk je op dit moment?",
    low: "Bijna niets",
    high: "Bijna alles",
  },
  {
    id: "herstel",
    kicker: "02  Herstel",
    question: "Hoe goed kom je ’s avonds en in het weekend nog tot rust?",
    low: "Nauwelijks",
    high: "Goed",
  },
  {
    id: "seinen",
    kicker: "03  Signalen",
    question: "Hoe vaak ga je door terwijl je lichaam of hoofd al seint dat het te veel is?",
    low: "Zelden",
    high: "Bijna altijd",
  },
  {
    id: "los",
    kicker: "04  Loslaten",
    question: "Hoe moeilijk is het om verantwoordelijkheid te delen als het er echt toe doet?",
    low: "Lukt",
    high: "Bijna onmogelijk",
  },
] as const;

const STANCES: { id: Stance; title: string; text: string }[] = [
  {
    id: "functioneert",
    title: "Ik functioneer nog",
    text: "Maar het kost meer energie dan vroeger.",
  },
  {
    id: "uitval",
    title: "Ik val uit, of dat dreigt",
    text: "Werken lukt niet meer zoals het moet.",
  },
  {
    id: "organisatie",
    title: "Ik zoek dit voor een team",
    text: "Preventie, werkdruk of duurzame inzetbaarheid.",
  },
];

function signalLoad(values: number[], count: number) {
  let sum = 0;
  const n = Math.max(1, Math.min(count, values.length));
  for (let i = 0; i < n; i++) {
    const v = values[i] ?? 0;
    sum += i === 1 ? 10 - v : v;
  }
  return sum / n;
}

function heaviest(values: number[]) {
  const named = [
    { label: "de energie die het werk kost", v: values[0] ?? 0 },
    { label: "te weinig herstel", v: 10 - (values[1] ?? 0) },
    { label: "doorgaan voorbij je signalen", v: values[2] ?? 0 },
    { label: "verantwoordelijkheid niet loslaten", v: values[3] ?? 0 },
  ];
  named.sort((a, b) => b.v - a.v);
  return named[0]?.label ?? "de druk";
}

function verdictFor(load: number, stance: Stance) {
  if (stance === "organisatie") {
    return {
      service: "organisaties" as ServiceId,
      topic: "Voor organisaties",
      title: "Eerder signaleren. Geen posters in de kantine.",
      body: "Ik help organisaties ingrijpen vóór mensen uitvallen. Workshops en maatwerk over werkdruk, burn-outpreventie en duurzame inzetbaarheid. Psychologisch onderbouwd, praktisch, en zonder open deuren.",
    };
  }
  if (stance === "uitval") {
    if (load >= 7.2) {
      return {
        service: "therapie" as ServiceId,
        topic: "Therapie",
        title: "Dit vraagt behandeling, geen peptalk.",
        body: "Als klachten je dagen bepalen, kijken we verder dan stress alleen. Ik werk met cognitieve gedragstherapie, en waar nodig met schematherapie, ACT of EMDR. Voor reguliere behandeling is er een wachtlijst. Betaalt je werkgever, dan is de werkgerichte route meestal sneller — daar houd ik plek voor vrij.",
      };
    }
    return {
      service: "werk" as ServiceId,
      topic: "Werkgerichte behandeling",
      title: "Eerst het werk weer draagbaar maken.",
      body: "Bij dreigend of bestaand verzuim richt de behandeling zich op herstel én op duurzaam functioneren. Trajecten van 8, 12 of 18 sessies, vaak gefinancierd door werkgever of arbodienst. Daarvoor is geen wachtlijst.",
    };
  }
  if (load < 3.3) {
    return {
      service: "kompas" as ServiceId,
      topic: "Het Kompas",
      title: "Je hebt nog marge.",
      body: "Niets wijst erop dat je nu moet repareren. Wel is dit het moment waarop scherpe mensen hun marge vaak weggeven zonder het te merken. Een vrijblijvend kennismakingsgesprek van 30 minuten is genoeg om te toetsen of je koers klopt — of om het hierbij te laten.",
    };
  }
  if (load < 6.6) {
    return {
      service: "kompas" as ServiceId,
      topic: "Het Kompas",
      title: "Je functioneert nog. Dat is precies het moment.",
      body: "Je draait nog mee, en het kost te veel. Wachten tot je uitvalt is de duurste route. Het Kompas is zes maanden één-op-één, voor leiders die willen blijven presteren zonder zichzelf leeg te trekken. Met de 3R-methode: Recover, Reframe, Respond.",
    };
  }
  return {
    service: "kompas" as ServiceId,
    topic: "Het Kompas",
    title: "Je houdt het vol. Je lijf is het daar niet mee eens.",
    body: "Hoge eisen, veel verantwoordelijkheid, nét te lang doorgaan. Dat patroon ken ik. Het Kompas grijpt in vóór de uitval. Als je al over de rand bent, is een werkgericht traject of therapie eerlijker — zeg dat gerust. Ik praat je niet naar de mond.",
  };
}

function arcPath(r: number) {
  const cx = 100;
  const cy = 100;
  const a0 = (150 * Math.PI) / 180;
  const a1 = (30 * Math.PI) / 180;
  const x0 = cx + r * Math.cos(a0);
  const y0 = cy + r * Math.sin(a0);
  const x1 = cx + r * Math.cos(a1);
  const y1 = cy + r * Math.sin(a1);
  return `M ${x0.toFixed(2)} ${y0.toFixed(2)} A ${r} ${r} 0 1 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`;
}

function Gauge({ value }: { value: number }) {
  const raw = useId().replace(/:/g, "");
  const grad = `gauge-${raw}`;
  const angle = -120 + (value / 10) * 240;
  return (
    <div className="bw-gauge-wrap">
      <svg viewBox="0 0 200 176" role="img" aria-label={`Belasting ${value.toFixed(1)} van 10`}>
        <defs>
          <linearGradient id={grad} x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#12d98a" />
            <stop offset="50%" stopColor="#14d0c4" />
            <stop offset="100%" stopColor="#2b78e6" />
          </linearGradient>
        </defs>
        {[86, 74, 62].map((r, i) => (
          <path
            key={r}
            d={arcPath(r)}
            fill="none"
            stroke={`url(#${grad})`}
            strokeWidth={i === 2 ? 2.2 : 1.25}
            strokeLinecap="round"
            opacity={i === 1 ? 0.75 : 1}
          />
        ))}
        <g style={{ transform: `rotate(${angle}deg)`, transformOrigin: "100px 100px" }}>
          <line x1="100" y1="100" x2="100" y2="34" stroke="#f4f6fa" strokeWidth="1.15" />
        </g>
        <circle cx="100" cy="100" r="3.2" fill="#04c096" />
        <text className="bw-gauge-num" x="100" y="146" textAnchor="middle">
          {value.toFixed(1).replace(".", ",")}
        </text>
        <text className="bw-gauge-cap" x="100" y="160" textAnchor="middle">
          BELASTING
        </text>
      </svg>
    </div>
  );
}

export function Drukcheck({
  onRecommend,
}: {
  onRecommend: (service: ServiceId, topic: string) => void;
}) {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState([5, 5, 5, 5]);
  const [stance, setStance] = useState<Stance | null>(null);
  const [done, setDone] = useState(false);

  const liveCount = done ? 4 : Math.min(step + 1, 4);
  const load = useMemo(() => signalLoad(values, done ? 4 : liveCount), [values, done, liveCount]);
  const result = stance ? verdictFor(signalLoad(values, 4), stance) : null;
  const signal = SIGNALS[step];

  function setCurrent(next: number) {
    setValues((prev) => prev.map((v, i) => (i === step ? next : v)));
  }

  function finish(next: Stance) {
    setStance(next);
    setDone(true);
    const v = verdictFor(signalLoad(values, 4), next);
    onRecommend(v.service, v.topic);
  }

  function reset() {
    setStep(0);
    setValues([5, 5, 5, 5]);
    setStance(null);
    setDone(false);
  }

  return (
    <div className="bw-check">
      <div>
        <p className="bw-rule-label">
          <i />
          <span>De drukcheck</span>
          <i />
        </p>
        <h2>Waar sta je, vóór je uitvalt?</h2>
        <p className="bw-prose" style={{ marginTop: "1rem" }}>
          Geen test om je ongerust te maken. Vier signalen, één positie, en een eerlijk voorstel
          voor een route. Hetzelfde kompas dat in de praktijk het gesprek opent.
        </p>
        <ol className="bw-steps">
          {SIGNALS.map((item, i) => (
            <li key={item.id} data-on={step === i || (done && i < 4) ? "true" : "false"}>
              <b>{item.kicker.slice(0, 2)}</b>
              <span>{item.question}</span>
            </li>
          ))}
          <li data-on={step === 4 || done ? "true" : "false"}>
            <b>05</b>
            <span>Waar sta je nu?</span>
          </li>
        </ol>
      </div>

      <div className="bw-instrument" aria-live="polite">
        <Gauge value={done && result ? signalLoad(values, 4) : load} />

        {!done && signal && step < 4 && (
          <>
            <h3 className="bw-q">{signal.question}</h3>
            <label className="bw-slider">
              <span className="sr-only">{signal.question}</span>
              <span className="bw-slider-top" aria-hidden="true">
                <span>{signal.low}</span>
                <span>{values[step]} / 10</span>
                <span>{signal.high}</span>
              </span>
              <input
                type="range"
                min={0}
                max={10}
                step={1}
                value={values[step]}
                onChange={(e) => setCurrent(Number(e.target.value))}
              />
            </label>
            <div className="bw-check-actions">
              {step > 0 && (
                <button type="button" className="bw-btn bw-btn-line" onClick={() => setStep((s) => s - 1)}>
                  Terug
                </button>
              )}
              <button type="button" className="bw-btn bw-btn-solid" onClick={() => setStep((s) => s + 1)}>
                Dit klopt
              </button>
            </div>
          </>
        )}

        {!done && step === 4 && (
          <>
            <h3 className="bw-q">Waar sta je nu?</h3>
            <div className="bw-stances">
              {STANCES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="bw-stance"
                  data-on={stance === item.id ? "true" : "false"}
                  onClick={() => finish(item.id)}
                >
                  <strong>{item.title}</strong>
                  <span>{item.text}</span>
                </button>
              ))}
            </div>
            <div className="bw-check-actions">
              <button type="button" className="bw-btn bw-btn-line" onClick={() => setStep(3)}>
                Terug
              </button>
            </div>
          </>
        )}

        {done && result && (
          <div className="bw-result">
            <p className="bw-heavy">Het zwaarst weegt: {heaviest(values)}</p>
            <h3 className="bw-q" style={{ marginTop: "0.8rem" }}>
              {result.title}
            </h3>
            <p className="bw-prose" style={{ margin: "1rem auto 0", textAlign: "left" }}>
              {result.body}
            </p>
            <div className="bw-check-actions">
              <a className="bw-btn bw-btn-solid" href={`#${result.service}`}>
                Bekijk deze route
              </a>
              <a className="bw-btn bw-btn-line" href="#contact">
                Kennismaken
              </a>
              <button type="button" className="bw-btn bw-btn-line" onClick={reset}>
                Opnieuw
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
