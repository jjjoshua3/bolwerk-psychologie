import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { ArcField, RuleLabel, Wordmark } from "@/components/site/mark";
import { Drukcheck } from "@/components/site/drukcheck";
import type { ServiceId } from "@/components/site/types";

const LEFT_NAV = [
  { href: "#top", label: "Home" },
  { href: "#aanbod", label: "Aanbod" },
  { href: "#organisaties", label: "Organisaties" },
];

const RIGHT_NAV = [
  { href: "#drukcheck", label: "Drukcheck" },
  { href: "#danielle", label: "Over Daniëlle" },
  { href: "#contact", label: "Contact" },
];

const SERVICES: {
  id: ServiceId;
  index: string;
  title: string;
  forWhom: string;
  body: string;
  points: string[];
  photo?: { src: string; alt: string };
}[] = [
  {
    id: "kompas",
    index: "01",
    title: "Het Kompas",
    forWhom: "Voor CEO’s, executives en senior leiders",
    body: "Een intensief één-op-één traject van zes maanden. Je krijgt zicht op de patronen waardoor je onder druk te lang doorgaat, en leert eerder bijsturen — met de 3R-methode. Voor wie nog functioneert, maar merkt dat het steeds meer kost. Kennismaking: 30 minuten, vrijblijvend. Liever geconcentreerd en weg van de zaak? Het Kompas Executive is een driedaagse fast-track, bewust op afstand van werk en dagelijks leven.",
    points: [
      "Recover — energie en belastbaarheid terug",
      "Reframe — de patronen die je onder druk aansturen",
      "Respond — ander handelen als het ertoe doet",
      "Online of in de praktijk in Bergen op Zoom",
    ],
    photo: {
      src: "/media/kompas.jpg",
      alt: "Danielle in gesprek op een terras, met koffie",
    },
  },
  {
    id: "organisaties",
    index: "02",
    title: "Organisaties",
    forWhom: "Teams, leidinggevenden en HR",
    body: "Ik help organisaties eerder ingrijpen bij stress en overbelasting. Workshops en maatwerk rond werkdruk, burn-outpreventie en duurzame inzetbaarheid. Incompany of op een externe locatie. Geen platitudes, wel iets wat een team de week erna anders doet.",
    points: [
      "Mentale veerkracht in het team",
      "Werkdruk en gezondere grenzen",
      "Psychologische veiligheid",
      "Voor leidinggevenden, HR en teams",
    ],
    photo: {
      src: "/media/workshop.jpg",
      alt: "Workshop burn-outpreventie, Danielle bij een flip-over",
    },
  },
  {
    id: "werk",
    index: "03",
    title: "Werkgerichte behandeling",
    forWhom: "Bij dreigend of bestaand verzuim",
    body: "Voor medewerkers die door psychische klachten, stress of overbelasting dreigen uit te vallen of al zijn uitgevallen. De behandeling richt zich op herstel én op duurzaam functioneren, inclusief werkhervatting en re-integratie waar dat nodig is. Financiering door werkgever of arbodienst is mogelijk. Hiervoor houd ik plek vrij.",
    points: [
      "Trajecten van 8, 12 of 18 sessies",
      "Geen wachtlijst",
      "Herstel, functioneren en re-integratie",
      "Af te stemmen met werkgever of arbodienst",
    ],
    photo: {
      src: "/media/sessie.jpg",
      alt: "Danielle in een begeleidingsgesprek",
    },
  },
  {
    id: "therapie",
    index: "04",
    title: "Therapie",
    forWhom: "Als je bent vastgelopen",
    body: "Voor stress, burn-outklachten en andere psychische klachten die je dagen gaan bepalen. We brengen in kaart wat er speelt en werken aan herstel dat bij jouw hulpvraag past. Primair cognitieve gedragstherapie, aangevuld met schematherapie, ACT of EMDR als dat nodig is. Met of zonder verwijzing. Contractvrij: je krijgt een factuur.",
    points: [
      "Angst, paniek, somberheid, dwang, trauma",
      "Intake 45–60 minuten, sessies tot 45 minuten",
      "Maandag, dinsdag en vrijdag",
      "Voor reguliere behandeling geldt een wachtlijst",
    ],
    photo: {
      src: "/media/praktijk.jpg",
      alt: "Danielle in de praktijkruimte",
    },
  },
];

const TOPICS = [
  "Het Kompas",
  "Het Kompas - Executive",
  "Voor organisaties",
  "Werkgerichte behandeling",
  "Therapie",
  "Anders",
];

export function Home() {
  const [open, setOpen] = useState(false);
  const [service, setService] = useState<ServiceId>("kompas");
  const [topic, setTopic] = useState("Het Kompas");
  const [sent, setSent] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const heroRef = useRef<HTMLElement>(null);
  const [needle, setNeedle] = useState<number | null>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (reduce || !fine) return;
    let frame = 0;
    const onMove = (event: PointerEvent) => {
      const mark = el.querySelector(".bw-mark-core");
      if (!mark) return;
      const rect = mark.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const next = (Math.atan2(event.clientY - cy, event.clientX - cx) * 180) / Math.PI + 90;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setNeedle(next));
    };
    el.addEventListener("pointermove", onMove);
    return () => {
      el.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  function submit(form: HTMLFormElement) {
    const data = new FormData(form);
    const name = String(data.get("naam") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const phone = String(data.get("telefoon") ?? "").trim();
    const message = String(data.get("bericht") ?? "").trim();
    const subject = String(data.get("onderwerp") ?? topic);
    if (name.length < 2) {
      setError("Zet je naam erbij.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Dit e-mailadres klopt niet.");
      return;
    }
    if (message.length < 8) {
      setError("Schrijf in een paar zinnen wat er speelt.");
      return;
    }
    setError(null);
    const body = [`Naam: ${name}`, `E-mail: ${email}`, phone ? `Telefoon: ${phone}` : "", "", message]
      .filter((line) => line !== "")
      .join("\n");
    const href = `mailto:info@bolwerkpsychologie.nl?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(href);
    window.location.href = href;
  }

  return (
    <>
      <a className="bw-skip" href="#verhaal">
        Naar de inhoud
      </a>
      <header className="bw-header">
        <div className="bw-header-inner">
          <nav className="bw-nav-side" data-side="left" aria-label="Hoofdmenu">
            {LEFT_NAV.map((item) =>
              item.href === "#aanbod" ? (
                <div className="bw-drop" key={item.href}>
                  <a href={item.href}>
                    Aanbod <span aria-hidden="true">▾</span>
                  </a>
                  <div className="bw-drop-panel">
                    {SERVICES.map((service) => (
                      <a key={service.id} href={`#${service.id}`}>
                        {service.title}
                      </a>
                    ))}
                  </div>
                </div>
              ) : (
                <a key={item.href} href={item.href}>
                  {item.label}
                </a>
              ),
            )}
          </nav>
          <a className="bw-nav-mark" href="#top" aria-label="Bolwerk Psychologie">
            <img src="/media/mark.png" alt="" width={500} height={500} />
          </a>
          <nav className="bw-nav-side" data-side="right" aria-label="Hoofdmenu vervolg">
            {RIGHT_NAV.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            className="bw-menu-btn"
            aria-expanded={open}
            aria-label={open ? "Menu sluiten" : "Menu openen"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>
      <nav className="bw-mobile-nav" data-open={open ? "true" : "false"} aria-label="Mobiel menu">
        {[...LEFT_NAV, ...RIGHT_NAV].map((item) => (
          <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
            {item.label}
          </a>
        ))}
        {SERVICES.map((service) => (
          <a key={service.id} href={`#${service.id}`} onClick={() => setOpen(false)}>
            {service.title}
          </a>
        ))}
      </nav>

      <main id="top">
        <section className="bw-hero" ref={heroRef}>
          <div className="bw-wrap bw-hero-grid">
            <div>
              <p className="bw-kicker">Bergen op Zoom · online in heel Nederland</p>
              <h1>
                Je functioneert nog.
                <br />
                <em>Dat is precies het moment.</em>
              </h1>
              <p className="bw-lead">
                Stress en overbelasting beginnen lang voor je echt uitvalt. Ik ben Danielle,
                GZ-psycholoog. Ik haal hulp naar voren: ingrijpen vóór iemand omvalt, in plaats van
                achteraf repareren.
              </p>
              <div className="bw-actions">
                <a className="bw-btn bw-btn-solid" href="#drukcheck">
                  Doe de drukcheck
                </a>
                <a className="bw-btn bw-btn-line" href="#contact">
                  Neem contact op
                </a>
              </div>
            </div>
            <div>
              <div className="bw-mark-stage">
                <ArcField />
                <div className="bw-mark-core">
                  <img src="/media/mark.png" alt="Logo Bolwerk Psychologie" width={500} height={500} />
                  <span
                    className={needle === null ? "bw-needle bw-needle-idle" : "bw-needle"}
                    style={needle === null ? undefined : { ["--needle" as string]: `${needle}deg` }}
                  />
                  <span className="bw-mark-dot" />
                </div>
              </div>
              <div className="bw-hero-word">
                <Wordmark />
              </div>
            </div>
          </div>
          <div className="bw-scroll-hint">
            <span />
            Verder
          </div>
        </section>

        <section className="bw-proof" aria-label="Achtergrond">
          <ul className="bw-wrap">
            <li>GZ-psycholoog</li>
            <li>VGCt-supervisor en opleider</li>
            <li>20+ jaar</li>
            <li>1.000+ cliënten</li>
            <li>Voormalig manager</li>
            <li>BIG 39915030325</li>
          </ul>
        </section>

        <section className="bw-section" id="verhaal">
          <div className="bw-wrap bw-split">
            <figure>
              <div className="bw-frame">
                <img
                  src="/media/danielle.jpg"
                  alt="Danielle Mieger-Prinse aan een terrastafel, met een kop koffie"
                  width={1064}
                  height={1600}
                />
              </div>
              <figcaption className="bw-caption">Danielle Mieger-Prinse · GZ-psycholoog</figcaption>
            </figure>
            <div>
              <RuleLabel>Verder dan de klacht</RuleLabel>
              <h2>Je hoeft niet volledig vast te lopen om te merken dat de druk te hoog is.</h2>
              <div className="bw-prose" style={{ marginTop: "1.2rem" }}>
                <p>
                  Misschien functioneer je nog goed, maar kost het steeds meer. Je hoofd blijft
                  langer aan staan, herstellen lukt minder, de marge is kleiner dan vroeger. En
                  soms ben je inmiddels wél vastgelopen.
                </p>
                <p>
                  In beide gevallen kijk ik verder dan de klacht. Bij langdurige stress en burn-out
                  spelen vaak patronen mee: hoge eisen, veel verantwoordelijkheid, moeilijk
                  loslaten, nét te lang doorgaan.
                </p>
              </div>
              <p className="bw-quote" style={{ marginTop: "1.6rem" }}>
                “Wil je een psycholoog die je vooral naar de mond praat? Dan ben je bij mij
                waarschijnlijk aan het verkeerde adres.”
              </p>
            </div>
          </div>
        </section>

        <section className="bw-section bw-navy" id="drukcheck">
          <div className="bw-wrap">
            <Drukcheck
              onRecommend={(next, nextTopic) => {
                setService(next);
                setTopic(nextTopic);
              }}
            />
          </div>
        </section>

        <section className="bw-section" id="aanbod">
          <div className="bw-wrap">
            <RuleLabel>Aanbod</RuleLabel>
            <h2>Welke begeleiding past bij jou?</h2>
            <div className="bw-services" style={{ marginTop: "2rem" }}>
              {SERVICES.map((item) => {
                const on = service === item.id;
                return (
                  <article key={item.id} id={item.id}>
                    <h3 className="sr-only">{item.title}</h3>
                    <button
                      type="button"
                      className="bw-service"
                      aria-expanded={on}
                      onClick={() => setService(item.id)}
                    >
                      <span className="bw-service-top">
                        <span className="bw-service-idx">{item.index}</span>
                        <span>
                          <strong
                            style={{
                              fontWeight: 500,
                              letterSpacing: "0.16em",
                              textTransform: "uppercase",
                              fontSize: "0.95rem",
                            }}
                          >
                            {item.title}
                          </strong>
                          <p>{item.forWhom}</p>
                        </span>
                        <span className="bw-caption">{on ? "Open" : "Bekijk"}</span>
                      </span>
                      {on && (
                        <span className="bw-service-body">
                          <span />
                          <span>
                            <p>{item.body}</p>
                            <ul>
                              {item.points.map((point) => (
                                <li key={point}>{point}</li>
                              ))}
                            </ul>
                            {item.photo && (
                              <img
                                className="bw-org-photo"
                                src={item.photo.src}
                                alt={item.photo.alt}
                                width={1600}
                                height={1064}
                              />
                            )}
                          </span>
                        </span>
                      )}
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bw-section bw-navy" id="methode">
          <div className="bw-wrap">
            <RuleLabel>De 3R-methode</RuleLabel>
            <h2>Niet nóg een inzicht dat onder druk verdwijnt.</h2>
            <p className="bw-prose" style={{ marginTop: "1rem" }}>
              Veel mensen weten al wat ze anders zouden moeten doen. Onder druk doen ze het toch
              niet. Daarom werken de drie stappen van Het Kompas op elkaar in.
            </p>
            <div className="bw-rrr">
              <article>
                <span className="bw-dot" />
                <h3>
                  01
                  <span>Recover</span>
                </h3>
                <p>
                  Herstel je energie en belastbaarheid. Je leert de seinen van lichaam en hoofd
                  eerder lezen, en herstel inbouwen ook als de agenda vol ligt.
                </p>
              </article>
              <article>
                <span className="bw-dot" />
                <h3>
                  02
                  <span>Reframe</span>
                </h3>
                <p>
                  Begrijp welke overtuigingen je onder druk aansturen. We dagen die gedachten uit,
                  zodat je niet in hetzelfde patroon terugvalt.
                </p>
              </article>
              <article>
                <span className="bw-dot" />
                <h3>
                  03
                  <span>Respond</span>
                </h3>
                <p>
                  Ander gedrag op de momenten waarop het ertoe doet. Grenzen, loslaten, bij je
                  keuze blijven — ook als anderen het anders willen.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="bw-section" id="danielle">
          <div className="bw-wrap bw-split">
            <figure>
              <div className="bw-frame">
                <img
                  src="/media/danielle-portret.jpg"
                  alt="Danielle Mieger-Prinse, portret"
                  width={931}
                  height={1400}
                />
              </div>
              <figcaption className="bw-caption">
                Danielle Mieger-Prinse · GZ-psycholoog
              </figcaption>
            </figure>
            <div>
              <RuleLabel>Over Daniëlle</RuleLabel>
              <h2>Nuchter, nieuwsgierig, en niet bang voor een kritische vraag.</h2>
              <p className="bw-kicker" style={{ marginTop: "1rem" }}>
                GZ-psycholoog, VGCt-supervisor en opleider
              </p>
              <div className="bw-prose">
                <p>
                  Ik ben Danielle Mieger. Mijn fascinatie voor psychologie begon al vroeg: ik wilde
                  begrijpen waarom mensen doen wat ze doen, waarom we soms vastlopen en vooral wat
                  er nodig is om daadwerkelijk iets te veranderen. Die nieuwsgierigheid bracht me
                  naar de studie klinische psychologie aan Tilburg University. Inmiddels werk ik
                  ruim twintig jaar in de geestelijke gezondheidszorg en begeleidde ik meer dan
                  1.000 cliënten.
                </p>
                <p>
                  In de jaren daarna werkte ik als psycholoog en manager, onder andere binnen HSK.
                  Daar deed ik ervaring op als behandelaar én leidinggevende, en leerde ik de wereld
                  van verantwoordelijkheid, werkdruk en presteren ook van een andere kant kennen. In
                  2017 startte ik Bolwerk Psychologie. Ik wilde kleinschaliger werken, met meer
                  ruimte voor persoonlijke aandacht, maatwerk en de vrijheid om te doen wat ik
                  inhoudelijk belangrijk vind.
                </p>
                <p>
                  Naast mijn werk als GZ-psycholoog ben ik VGCt-supervisor en opleider. Sinds 2024
                  doe ik dat ook vanuit Bolwerk Opleidingen, waar ik psychologen opleid in
                  cognitieve gedragstherapie. Zelfzorg en professionele draagkracht krijgen daar
                  bewust aandacht. Goede psychologen opleiden betekent ook leren hoe je dit vak goed
                  kunt blijven doen.
                </p>
              </div>
              <p className="bw-aside">
                Ik word opvallend gelukkig van kaarsen die écht recht in een kandelaar staan. En van
                chocola. En chips trouwens ook. Mijn allergrootste trots is mijn kind.
              </p>
            </div>
          </div>
          <div className="bw-wrap">
            <div className="bw-facts">
              <p>
                <b>Tilburg</b>
                <span>Klinische psychologie</span>
              </p>
              <p>
                <b>HSK</b>
                <span>Behandelaar en manager</span>
              </p>
              <p>
                <b>2017</b>
                <span>Start van de praktijk</span>
              </p>
              <p>
                <b>2024</b>
                <span>Bolwerk Opleidingen</span>
              </p>
            </div>
            <div className="bw-gallery" aria-label="Foto’s uit de praktijk">
              <figure>
                <img src="/media/danielle.jpg" alt="Danielle met een kop koffie op het terras" width={931} height={1400} />
                <figcaption>Op het terras</figcaption>
              </figure>
              <figure>
                <img src="/media/organisatie.jpg" alt="Danielle in gesprek met een team" width={1600} height={1064} />
                <figcaption>Met een team</figcaption>
              </figure>
              <figure>
                <img src="/media/workshop.jpg" alt="Workshop burn-outpreventie" width={1600} height={1064} />
                <figcaption>Workshop</figcaption>
              </figure>
              <figure>
                <img src="/media/executive.jpg" alt="Begeleiding voor leiders" width={1600} height={1064} />
                <figcaption>Voor leiders</figcaption>
              </figure>
              <figure>
                <img src="/media/zelfscan.jpg" alt="Zelfscan burn-out" width={1600} height={1064} />
                <figcaption>Zelfscan</figcaption>
              </figure>
              <figure>
                <img src="/media/danielle-close.jpg" alt="Portret van Danielle" width={800} height={1000} />
                <figcaption>Portret</figcaption>
              </figure>
            </div>
            <p className="bw-caption" style={{ marginTop: "0.8rem" }}>
              Foto’s: Petri Vermunt · van de pagina’s van bolwerkpsychologie.nl
            </p>
          </div>
        </section>

        <section className="bw-section" id="praktisch" style={{ paddingTop: 0 }}>
          <div className="bw-wrap">
            <RuleLabel>Praktisch</RuleLabel>
            <div className="bw-practical">
              <article>
                <h3>Waar</h3>
                <p>
                  Zeekraal 14, 4617 JD Bergen op Zoom. Goed bereikbaar met de auto. Online
                  begeleiding door heel Nederland — ook Breda, Roosendaal en Zeeland.
                </p>
              </article>
              <article>
                <h3>Wanneer</h3>
                <p>
                  Behandeling op maandag, dinsdag en vrijdag. Intake duurt 45 tot 60 minuten,
                  behandelgesprekken maximaal 45 minuten.
                </p>
              </article>
              <article>
                <h3>Vergoeding</h3>
                <p>
                  Met of zonder verwijzing van de huisarts. Contractvrij. Burn-out is geen
                  verzekerde diagnose; soms is vergoeding mogelijk bij een andere classificatie.
                  Werkgerichte trajecten lopen vaak via de werkgever.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section id="contact">
          <div className="bw-contact">
            <div className="bw-contact-info">
              <RuleLabel>Contact</RuleLabel>
              <h2 style={{ marginTop: "0.8rem" }}>Kort afstemmen is genoeg om te beginnen.</h2>
              <p className="bw-prose" style={{ marginTop: "1rem" }}>
                Individueel, in de praktijk of voor je organisatie. Ik lees wat je stuurt en neem
                contact op. Bellen kan ook.
              </p>
              <p className="bw-contact-line" style={{ marginTop: "2rem" }}>
                <a href="tel:+31623906698">06 23906698</a>
              </p>
              <p className="bw-contact-line">
                <a href="mailto:info@bolwerkpsychologie.nl">info@bolwerkpsychologie.nl</a>
              </p>
              <p className="bw-contact-line">
                <a
                  href="https://maps.google.com/?q=Zeekraal+14,+4617+JD+Bergen+op+Zoom"
                  target="_blank"
                  rel="noreferrer"
                >
                  Zeekraal 14
                  <br />
                  4617 JD Bergen op Zoom
                </a>
              </p>
            </div>
            <div className="bw-contact-form">
              <RuleLabel>Bericht</RuleLabel>
              <form
                className="bw-form"
                onSubmit={(event) => {
                  event.preventDefault();
                  submit(event.currentTarget);
                }}
              >
                <label className="bw-field">
                  <span>Waar gaat het over</span>
                  <select
                    name="onderwerp"
                    value={topic}
                    onChange={(event) => setTopic(event.target.value)}
                  >
                    {TOPICS.map((item) => (
                      <option key={item}>{item}</option>
                    ))}
                  </select>
                </label>
                <label className="bw-field">
                  <span>Naam</span>
                  <input name="naam" autoComplete="name" />
                </label>
                <label className="bw-field">
                  <span>E-mailadres</span>
                  <input name="email" type="email" autoComplete="email" />
                </label>
                <label className="bw-field">
                  <span>Telefoonnummer</span>
                  <input name="telefoon" type="tel" autoComplete="tel" />
                </label>
                <label className="bw-field">
                  <span>Je vraag of situatie</span>
                  <textarea name="bericht" />
                </label>
                {error && <p className="bw-error">{error}</p>}
                <div>
                  <button className="bw-btn bw-btn-navy" type="submit">
                    {sent ? "Opnieuw openen in mail" : "Verstuur via e-mail"}
                  </button>
                  <p className="bw-form-note">
                    Dit opent je mailprogramma met het bericht al ingevuld, gericht aan
                    info@bolwerkpsychologie.nl. Er wordt vanaf deze pagina niets opgeslagen.
                  </p>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="bw-footer">
        <div className="bw-wrap bw-footer-grid">
          <div>
          <div className="bw-footer-brand">
            <img src="/media/mark.png" alt="" width={500} height={500} />
            <Wordmark />
          </div>
            <small>
              Danielle Mieger-Prinse, GZ-psycholoog / cognitief gedragstherapeut VGCt
              <br />
              BIG 39915030325 · KVK 68193068
              <br />© 2026 Bolwerk Psychologie
            </small>
          </div>
          <small>
            Concept-demo in het bestaande merk.
            <br />
            De praktijk:{" "}
            <a href="https://www.bolwerkpsychologie.nl/" target="_blank" rel="noreferrer">
              bolwerkpsychologie.nl
            </a>
            <br />
            <a href="https://www.instagram.com/bolwerkpsychologie/" target="_blank" rel="noreferrer">
              Instagram
            </a>
            {" · "}
            <a href="https://www.linkedin.com/company/18149882/" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </small>
        </div>
      </footer>
    </>
  );
}
