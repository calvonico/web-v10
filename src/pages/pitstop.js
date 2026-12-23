import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import pitstopIcon from "../img/apps/pitstop.png";

// Privacy policy and support pages for the Pitstop iOS app, linked from the
// App Store listing and from the app itself. Both languages live here; the
// app opens them with ?lang=es or ?lang=en, otherwise the browser decides.

const CONTACT = "hola@nicocalvo.com";
const UPDATED = { es: "7 de diciembre de 2026", en: "December 7, 2026" };

const privacy = {
  es: {
    title: "Política de privacidad",
    intro:
      "Pitstop es una app para llevar el mantenimiento y los gastos de tus vehículos. Está hecha para que tus datos sean tuyos: no hay cuentas, ni analítica, ni publicidad, ni rastreo. No recojo ni vendo información personal.",
    sections: [
      {
        heading: "Lo que guardas en la app",
        paragraphs: [
          "Los vehículos, servicios, repostajes, lecturas de kilometraje, gastos, notas, fotos, facturas y documentos que añades se guardan solo en tu dispositivo. No se envían a ningún servidor mío.",
        ],
      },
      {
        heading: "Copia de seguridad en iCloud",
        paragraphs: [
          "Si usas la copia de seguridad, Pitstop guarda un archivo con tus datos en el espacio privado de la app dentro de tu propia cuenta de iCloud. Solo tu Apple ID puede acceder a ella; yo no tengo acceso. Ese almacenamiento se rige por la política de privacidad de Apple.",
          "Puedes borrar la copia en cualquier momento desde Ajustes › [tu nombre] › iCloud › Gestionar almacenamiento.",
        ],
      },
      {
        heading: "Cámara, fotos y archivos",
        paragraphs: [
          "Pitstop solo accede a la cámara, a tus fotos o a tus archivos cuando eliges añadir una foto del vehículo, una factura o un documento. Se guarda una copia dentro de la app; nada se sube a internet.",
        ],
      },
      {
        heading: "Recordatorios",
        paragraphs: [
          "Los avisos de mantenimiento son notificaciones locales que se programan en tu dispositivo. No pasan por ningún servidor.",
        ],
      },
      {
        heading: "Informes que compartes",
        paragraphs: [
          "Cuando exportas un informe en PDF, se crea en tu dispositivo y lo compartes con quien tú elijas. Pitstop no lo envía a ningún otro sitio.",
        ],
      },
      {
        heading: "Actualizaciones de la app",
        paragraphs: [
          "Para recibir correcciones sin pasar por la App Store, la app consulta los servidores de Expo (EAS Update). Esa consulta incluye solo datos técnicos, como la versión de la app, la plataforma y un identificador aleatorio de instalación. No incluye nada de lo que guardas en Pitstop.",
        ],
      },
      {
        heading: "Compras",
        paragraphs: [
          "Las compras dentro de la app las procesa Apple. No recibo tus datos de pago.",
        ],
      },
      {
        heading: "Borrar tus datos",
        paragraphs: [
          "Puedes borrar cualquier vehículo y su historial desde la propia app. Si desinstalas Pitstop, todo lo guardado en el dispositivo se elimina. La copia de iCloud se borra como se explica arriba.",
        ],
      },
      {
        heading: "Menores",
        paragraphs: [
          "Pitstop no está dirigida a menores de 13 años y no recoge datos de nadie.",
        ],
      },
      {
        heading: "Cambios en esta política",
        paragraphs: [
          "Si algo cambia, actualizaré esta página y la fecha de abajo. Si un cambio afecta a cómo se tratan tus datos, también lo verás en la app.",
        ],
      },
    ],
    contact: "¿Dudas? Escríbeme a",
    updated: "Última actualización",
  },
  en: {
    title: "Privacy policy",
    intro:
      "Pitstop is an app for keeping track of your vehicles' maintenance and costs. It's built so your data stays yours: there are no accounts, no analytics, no ads and no tracking. I don't collect or sell personal information.",
    sections: [
      {
        heading: "What you keep in the app",
        paragraphs: [
          "The vehicles, services, fill-ups, odometer readings, costs, notes, photos, invoices and documents you add are stored only on your device. They're never sent to a server of mine.",
        ],
      },
      {
        heading: "iCloud backup",
        paragraphs: [
          "If you use the backup, Pitstop saves a file with your data in the app's private space inside your own iCloud account. Only your Apple ID can access it; I can't. That storage is covered by Apple's privacy policy.",
          "You can delete the backup at any time in Settings › [your name] › iCloud › Manage Storage.",
        ],
      },
      {
        heading: "Camera, photos and files",
        paragraphs: [
          "Pitstop only accesses the camera, your photos or your files when you choose to add a vehicle photo, an invoice or a document. A copy is kept inside the app; nothing is uploaded.",
        ],
      },
      {
        heading: "Reminders",
        paragraphs: [
          "Maintenance reminders are local notifications scheduled on your device. They don't go through any server.",
        ],
      },
      {
        heading: "Reports you share",
        paragraphs: [
          "When you export a PDF report, it's created on your device and you share it with whoever you choose. Pitstop doesn't send it anywhere else.",
        ],
      },
      {
        heading: "App updates",
        paragraphs: [
          "To get fixes without going through the App Store, the app checks Expo's servers (EAS Update). That check only includes technical details such as the app version, the platform and a random install identifier. It never includes anything you keep in Pitstop.",
        ],
      },
      {
        heading: "Purchases",
        paragraphs: [
          "In-app purchases are processed by Apple. I don't receive your payment details.",
        ],
      },
      {
        heading: "Deleting your data",
        paragraphs: [
          "You can delete any vehicle and its history from the app. Uninstalling Pitstop removes everything stored on the device. The iCloud backup is deleted as described above.",
        ],
      },
      {
        heading: "Children",
        paragraphs: [
          "Pitstop isn't directed at children under 13 and doesn't collect data from anyone.",
        ],
      },
      {
        heading: "Changes to this policy",
        paragraphs: [
          "If anything changes, I'll update this page and the date below. If a change affects how your data is handled, you'll also see it in the app.",
        ],
      },
    ],
    contact: "Questions? Write to me at",
    updated: "Last updated",
  },
};

const support = {
  es: {
    title: "Soporte",
    intro:
      "¿Algo no funciona, tienes una idea o una pregunta? Escríbeme y te respondo personalmente.",
    write: "Escribir a soporte",
    tip: "Si es un problema, cuéntame qué modelo de iPhone usas, la versión de iOS y la de Pitstop (la ves en Ajustes, dentro de la app).",
    faqTitle: "Preguntas frecuentes",
    faq: [
      {
        q: "¿Dónde se guardan mis datos?",
        a: "En tu iPhone. Si activas la copia de seguridad, también en tu cuenta de iCloud. No hay servidores ni cuentas de Pitstop.",
      },
      {
        q: "Cambié de iPhone, ¿cómo recupero todo?",
        a: "En el iPhone anterior, abre Ajustes en Pitstop y pulsa «Hacer copia ahora». En el nuevo, con el mismo Apple ID, abre Ajustes en Pitstop y pulsa «Restaurar desde iCloud».",
      },
      {
        q: "No me llegan los recordatorios",
        a: "Revisa que las notificaciones de Pitstop estén permitidas en Ajustes › Notificaciones › Pitstop y que el modo Concentración no las esté silenciando.",
      },
      {
        q: "¿Cómo borro mis datos?",
        a: "Puedes borrar cada vehículo desde su pantalla de edición. Desinstalar la app borra todo lo del dispositivo. La copia de iCloud se borra en Ajustes › [tu nombre] › iCloud › Gestionar almacenamiento.",
      },
    ],
    privacyLink: "Política de privacidad",
  },
  en: {
    title: "Support",
    intro:
      "Something not working, got an idea or a question? Write to me and I'll get back to you personally.",
    write: "Email support",
    tip: "If it's a problem, tell me your iPhone model, your iOS version and your Pitstop version (you'll find it in Settings inside the app).",
    faqTitle: "Frequently asked questions",
    faq: [
      {
        q: "Where is my data stored?",
        a: "On your iPhone. If you turn on the backup, also in your iCloud account. There are no Pitstop servers or accounts.",
      },
      {
        q: "I got a new iPhone. How do I get everything back?",
        a: "On your old iPhone, open Settings in Pitstop and tap “Back up now”. On the new one, signed in with the same Apple ID, open Settings in Pitstop and tap “Restore from iCloud”.",
      },
      {
        q: "I'm not getting reminders",
        a: "Check that Pitstop notifications are allowed in Settings › Notifications › Pitstop and that a Focus mode isn't silencing them.",
      },
      {
        q: "How do I delete my data?",
        a: "You can delete each vehicle from its edit screen. Uninstalling the app removes everything on the device. The iCloud backup is deleted in Settings › [your name] › iCloud › Manage Storage.",
      },
    ],
    privacyLink: "Privacy policy",
  },
};

function initialLang(param) {
  if (param === "es" || param === "en") return param;
  const nav = typeof navigator !== "undefined" ? navigator.language || "" : "";
  return nav.toLowerCase().startsWith("es") ? "es" : "en";
}

function LangSwitch({ lang, setLang }) {
  return (
    <div className="flex gap-1 rounded-full bg-zinc-100 p-1 text-xs font-medium dark:bg-zinc-800">
      {["es", "en"].map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`rounded-full px-3 py-1 uppercase transition-colors ${
            lang === l
              ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-600 dark:text-white"
              : "text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

function Shell({ lang, setLang, title, children }) {
  return (
    <div className="css2">
      <div className="columnas-contenido">
        <Link
          to="/"
          className="mb-3 flex w-fit items-center gap-1 text-sm text-gray-500 transition-colors hover:text-gray-900 dark:text-zinc-400 dark:hover:text-white"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="2.5"
            stroke="currentColor"
            className="h-4 w-4"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
          Home
        </Link>
        <div className="cuadro-bio dark:bg-slate-950">
          <div className="px-6 py-6 sm:py-12 lg:px-8">
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, ease: [0.6, -0.05, 0.01, 0.99] }}
            >
              <div lang={lang} className="mx-auto max-w-2xl text-base leading-7 text-gray-700 dark:text-zinc-200">
                <div className="flex items-center justify-between gap-4">
                  {/* A plain link: the landing is its own page, outside the React app. */}
                  <a href={lang === "es" ? "/pitstop/es" : "/pitstop?lang=en"} className="flex items-center gap-3">
                    <img
                      src={pitstopIcon}
                      alt=""
                      className="h-11 w-11 rounded-[0.7rem] shadow-md shadow-zinc-800/10"
                    />
                    <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Pitstop</span>
                  </a>
                  <LangSwitch lang={lang} setLang={setLang} />
                </div>
                <h1 className="mt-8 text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
                  {title}
                </h1>
                {children}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

const mail = (
  <a
    href={`mailto:${CONTACT}?subject=Pitstop`}
    className="font-medium text-teal-700 hover:text-teal-600 dark:text-teal-300 dark:hover:text-teal-200"
  >
    {CONTACT}
  </a>
);

function Privacy({ lang, setLang }) {
  const c = privacy[lang];
  return (
    <Shell lang={lang} setLang={setLang} title={c.title}>
      <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-zinc-300">{c.intro}</p>
      {c.sections.map((s) => (
        <section key={s.heading} className="mt-10">
          <h2 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">{s.heading}</h2>
          {s.paragraphs.map((p) => (
            <p key={p} className="mt-3">
              {p}
            </p>
          ))}
        </section>
      ))}
      <p className="mt-12">
        {c.contact} {mail}.
      </p>
      <p className="mt-2 text-sm text-gray-500 dark:text-zinc-400">
        {c.updated}: {UPDATED[lang]}
      </p>
    </Shell>
  );
}

function Support({ lang, setLang }) {
  const c = support[lang];
  return (
    <Shell lang={lang} setLang={setLang} title={c.title}>
      <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-zinc-300">{c.intro}</p>
      <div className="mt-8 rounded-2xl bg-neutral-100 p-6 dark:bg-slate-900">
        <a
          href={`mailto:${CONTACT}?subject=Pitstop`}
          className="inline-flex items-center rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          {c.write}
        </a>
        <p className="mt-3 text-sm text-gray-600 dark:text-zinc-300">{CONTACT}</p>
        <p className="mt-4 text-sm text-gray-500 dark:text-zinc-400">{c.tip}</p>
      </div>
      <h2 className="mt-12 text-xl font-bold tracking-tight text-gray-900 dark:text-white">{c.faqTitle}</h2>
      <dl className="mt-4 divide-y divide-gray-200 dark:divide-zinc-800">
        {c.faq.map((f) => (
          <div key={f.q} className="py-5">
            <dt className="font-semibold text-gray-900 dark:text-white">{f.q}</dt>
            <dd className="mt-2">{f.a}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-10 text-sm">
        <Link
          to={`/pitstop/privacy?lang=${lang}`}
          className="font-medium text-teal-700 hover:text-teal-600 dark:text-teal-300 dark:hover:text-teal-200"
        >
          {c.privacyLink} &rarr;
        </Link>
      </p>
    </Shell>
  );
}

export default function PitstopPage({ page }) {
  const [params] = useSearchParams();
  const [lang, setLang] = useState(() => initialLang(params.get("lang")));
  return page === "support" ? <Support lang={lang} setLang={setLang} /> : <Privacy lang={lang} setLang={setLang} />;
}
