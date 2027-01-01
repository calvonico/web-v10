import { Link } from "react-router-dom";
import { motion } from "framer-motion";

// What the support and privacy pages of every app share. An app is
// { name, icon, home?, privacy? }; its name is also the subject of the emails.

export const CONTACT = "hola@nicocalvo.com";
export const mailto = (app) => `mailto:${CONTACT}?subject=${encodeURIComponent(app.name)}`;

export function initialLang(param) {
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

function Brand({ app }) {
  return (
    <>
      <img
        src={app.icon}
        alt=""
        className="h-11 w-11 rounded-[0.7rem] shadow-md shadow-zinc-800/10"
      />
      <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{app.name}</span>
    </>
  );
}

function Shell({ app, lang, setLang, title, children }) {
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
          {lang === "es" ? "Inicio" : "Home"}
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
                  {app.home ? (
                    <a href={app.home(lang)} className="flex items-center gap-3">
                      <Brand app={app} />
                    </a>
                  ) : (
                    <span className="flex items-center gap-3">
                      <Brand app={app} />
                    </span>
                  )}
                  {setLang && <LangSwitch lang={lang} setLang={setLang} />}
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

export function Support({ app, copy: c, lang, setLang }) {
  return (
    <Shell app={app} lang={lang} setLang={setLang} title={c.title}>
      <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-zinc-300">{c.intro}</p>
      <div className="mt-8 rounded-2xl bg-neutral-100 p-6 dark:bg-slate-900">
        <a
          href={mailto(app)}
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
      {app.privacy && (
        <p className="mt-10 text-sm">
          <Link
            to={`${app.privacy}?lang=${lang}`}
            className="font-medium text-teal-700 hover:text-teal-600 dark:text-teal-300 dark:hover:text-teal-200"
          >
            {c.privacyLink} &rarr;
          </Link>
        </p>
      )}
    </Shell>
  );
}

export function Privacy({ app, copy: c, updated, lang, setLang }) {
  return (
    <Shell app={app} lang={lang} setLang={setLang} title={c.title}>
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
        {c.contact}{" "}
        <a
          href={mailto(app)}
          className="font-medium text-teal-700 hover:text-teal-600 dark:text-teal-300 dark:hover:text-teal-200"
        >
          {CONTACT}
        </a>
        .
      </p>
      <p className="mt-2 text-sm text-gray-500 dark:text-zinc-400">
        {c.updated}: {updated}
      </p>
    </Shell>
  );
}
