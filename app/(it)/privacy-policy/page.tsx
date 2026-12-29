import Link from 'next/link';
import LanguageSwitcher from '@/components/LanguageSwitcher';

export default function PrivacyPolicyPage() {
  return (
    <>
    <header className="nav scrolled">

<Link href="/" className="brand">

  <img
    src="/images/logo-dark.png"
    alt="Al Belvedere"
    className="brandLogo"
  />

  <div className="brandText">
    <span className="brandTitle">
      Al Belvedere di San Nicola Arcella
    </span>
  </div>

</Link>

<LanguageSwitcher page="/privacy-policy" language="it" />
</header>
    <main
      style={{
        maxWidth: '900px',
        margin: '0 auto',
        padding: '140px 24px 100px',
        lineHeight: 1.8,
        color: '#223238',
      }}
    >
      <p
        style={{
          textTransform: 'uppercase',
          letterSpacing: '0.18em',
          fontSize: '13px',
          marginBottom: '18px',
        }}
      >
        Privacy Policy
      </p>

      <h1
        style={{
          fontFamily: 'Georgia, serif',
          fontSize: '64px',
          lineHeight: 1,
          marginBottom: '42px',
        }}
      >
        Informativa Privacy
      </h1>

      <p>
        La presente informativa descrive le modalità di gestione del sito web
        “Al Belvedere di San Nicola Arcella” in riferimento al trattamento dei
        dati personali degli utenti che lo consultano o che contattano la
        struttura tramite e-mail, telefono o WhatsApp.
      </p>

      <p>
        Il trattamento dei dati personali avviene nel rispetto del Regolamento
        UE 2016/679 (“GDPR”) e della normativa italiana applicabile in materia
        di protezione dei dati personali.
      </p>

      <h2 style={sectionTitle}>1. Titolare del trattamento</h2>

      <p>
        Il Titolare del trattamento è:
        <br />
        <strong>Giovanni Esposito <br /> Al Belvedere di San Nicola Arcella</strong>
        <br />
        Corso Umberto I, 12
        <br />
        87020 San Nicola Arcella (CS), Italia
        <br />
        E-mail: giovanniesposito99.ge@gmail.com
        <br />
        Telefono: +39 348 572 1282
      </p>

      <h2 style={sectionTitle}>2. Tipologia di dati raccolti</h2>

      <p>
        Il sito non raccoglie dati personali tramite moduli di registrazione o
        strumenti di profilazione.
      </p>

      <p>
        Tuttavia, possono essere trattati dati personali forniti volontariamente
        dall’utente tramite:
      </p>

      <ul style={listStyle}>
        <li>contatto via e-mail;</li>
        <li>contatto telefonico;</li>
        <li>messaggi inviati tramite WhatsApp;</li>
        <li>richieste di disponibilità o informazioni sul soggiorno.</li>
      </ul>
      <br />
      <p>I dati trattati possono includere:</p>

      <ul style={listStyle}>
        <li>nome e cognome;</li>
        <li>numero di telefono;</li>
        <li>indirizzo e-mail;</li>
        <li>
          informazioni relative al soggiorno richiesto o prenotato;
        </li>
        <li>
          eventuali ulteriori dati comunicati spontaneamente dall’utente.
        </li>
      </ul>

      <h2 style={sectionTitle}>3. Finalità del trattamento</h2>

      <p>I dati personali sono trattati per:</p>

      <ul style={listStyle}>
        <li>rispondere a richieste di informazioni o disponibilità;</li>
        <li>gestire prenotazioni e soggiorni;</li>
        <li>adempiere ad obblighi fiscali e normativi;</li>
        <li>
          adempiere agli obblighi previsti dalla normativa italiana in materia
          di pubblica sicurezza e ospitalità;
        </li>
        <li>gestire comunicazioni con gli ospiti.</li>
      </ul>

      <h2 style={sectionTitle}>4. Base giuridica del trattamento</h2>

      <p>
        Il trattamento dei dati si basa:
      </p>

      <ul style={listStyle}>
        <li>
          sull’esecuzione di misure precontrattuali o contrattuali richieste
          dall’utente;
        </li>
        <li>
          sull’adempimento di obblighi legali cui è soggetto il Titolare;
        </li>
        <li>
          sul legittimo interesse del Titolare alla gestione delle comunicazioni
          con gli utenti.
        </li>
      </ul>

      <h2 style={sectionTitle}>5. Modalità del trattamento</h2>

      <p>
        I dati sono trattati mediante strumenti informatici e telematici,
        adottando misure di sicurezza adeguate a prevenire accessi non
        autorizzati, divulgazione, modifica o distruzione non autorizzata dei
        dati.
      </p>

      <h2 style={sectionTitle}>6. Conservazione dei dati</h2>

      <p>
        I dati personali sono conservati per il tempo strettamente necessario
        alle finalità per cui sono stati raccolti e comunque nel rispetto degli
        obblighi di legge applicabili.
      </p>

      <h2 style={sectionTitle}>7. Comunicazione dei dati</h2>

      <p>
        I dati potranno essere comunicati a fornitori di servizi tecnici,
        hosting provider o consulenti esclusivamente per finalità connesse alla
        gestione del sito e dell’attività ricettiva, nel rispetto della
        normativa vigente.
      </p>

      <p>
        I dati non vengono diffusi né ceduti a terzi per finalità commerciali o
        di marketing.
      </p>

      <h2 style={sectionTitle}>8. Cookie</h2>

      <p>
        Questo sito utilizza esclusivamente cookie tecnici necessari al corretto
        funzionamento del sito stesso.
      </p>

      <p>
        Alla data attuale non vengono utilizzati cookie di profilazione,
        marketing o strumenti di analisi statistica di terze parti.
      </p>

      <h2 style={sectionTitle}>9. Diritti dell’utente</h2>

      <p>
        Ai sensi degli articoli 15 e seguenti del GDPR, l’utente può esercitare
        in qualsiasi momento i seguenti diritti:
      </p>

      <ul style={listStyle}>
        <li>accesso ai propri dati personali;</li>
        <li>rettifica o aggiornamento dei dati;</li>
        <li>cancellazione dei dati;</li>
        <li>limitazione del trattamento;</li>
        <li>opposizione al trattamento;</li>
        <li>presentazione di reclamo al Garante Privacy.</li>
      </ul>
      <br />
      <p>
        Le richieste possono essere inviate all’indirizzo:
        <br />
        <strong>giovanniesposito99.ge@gmail.com</strong>
      </p>

      <h2 style={sectionTitle}>10. Modifiche alla presente informativa</h2>

      <p>
        La presente Privacy Policy può essere aggiornata o modificata in qualsiasi
        momento. Gli utenti sono invitati a consultarla periodicamente.
      </p>

      <p style={{ marginTop: '54px', opacity: 0.6 }}>
        Ultimo aggiornamento: Maggio 2026
      </p>
    </main>
    </>);
}

const sectionTitle = {
  fontFamily: 'Georgia, serif',
  fontSize: '34px',
  marginTop: '54px',
  marginBottom: '18px',
};

const listStyle = {
  paddingLeft: '22px',
  marginTop: '12px',
};