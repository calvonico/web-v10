import { Link } from "react-router-dom";
import { motion } from "framer-motion";

// Reusable template for a project case-study page (see pages/walletApp.js for
// a fully filled-out example). `sections` is an ordered list of content
// blocks: { heading, paragraphs: string[], images: { src, alt }[],
// screens: { src, alt }[], framed, caption }. `screens` renders phone
// screenshots side by side on a soft band (scrollable on mobile); set
// `framed` when the images already include the device frame.
// Optional: `items: { title, text }[]` renders short titled blocks (e.g.
// decisions) and `steps: { label, text, src, alt }[]` renders a numbered flow
// of framed screens joined by arrows.
export default function CaseStudy({
  title,
  subtitle,
  hero,
  overview,
  role,
  responsibilities,
  website,
  appStore,
  sections = [],
  backTo = "/work",
  backLabel = "Work",
}) {
  return (
    <>
      <div className="css2">
        <div className="columnas-contenido">
          <Link
            to={backTo}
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
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 19.5L8.25 12l7.5-7.5"
              />
            </svg>
            {backLabel}
          </Link>
          <div className="cuadro-bio dark:bg-slate-950">
            <div className="py-2 sm:px-6 sm:py-12 lg:px-8">
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, ease: [0.6, -0.05, 0.01, 0.99] }}
                exit={{ opacity: 0 }}
              >
                <div className="mx-auto max-w-3xl text-base leading-7 text-gray-700 dark:text-white">
                  <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
                    {title}
                  </h1>
                  {subtitle && (
                    <p className="mt-6 text-xl leading-8 text-slate-400">
                      {subtitle}
                    </p>
                  )}

                  {hero && (
                    <figure className="mt-12">
                      <img
                        className="w-full rounded-xl bg-gray-50 shadow-2xl"
                        src={hero}
                        alt={title}
                      />
                    </figure>
                  )}

                  {(overview || role) && (
                    <div className="mt-16 max-w-full">
                      <dl className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 text-sm leading-5 lg:mx-0 lg:max-w-none lg:grid-cols-2">
                        {overview && (
                          <div>
                            <dt className="font-semibold text-gray-900 dark:text-white">
                              Overview
                            </dt>
                            <dd className="mt-1 text-gray-600 dark:text-white">
                              {overview}
                            </dd>
                          </div>
                        )}
                        {role && (
                          <div>
                            <dt className="font-semibold text-gray-900 dark:text-white">
                              Role
                            </dt>
                            <dd className="mt-1 text-gray-600 dark:text-white">
                              {role}
                            </dd>
                            {responsibilities && (
                              <>
                                <dt className="font-semibold mt-5 text-gray-90 dark:text-white">
                                  Responsibilities
                                </dt>
                                <dd className="mt-1 text-gray-600 dark:text-white">
                                  {responsibilities}
                                </dd>
                              </>
                            )}
                            {website && (
                              <>
                                <dt className="font-semibold mt-5 text-gray-900 dark:text-white">
                                  Website
                                </dt>
                                <dd className="mt-1">
                                  <a
                                    href={website}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-medium text-teal-700 hover:text-teal-600 dark:text-teal-300 dark:hover:text-teal-200"
                                  >
                                    {website.replace(/^https?:\/\//, "")} &rarr;
                                  </a>
                                </dd>
                              </>
                            )}
                            {appStore && (
                              <>
                                <dt className="font-semibold mt-5 text-gray-900 dark:text-white">
                                  Download
                                </dt>
                                <dd className="mt-1">
                                  <a
                                    href={appStore}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-medium text-teal-700 hover:text-teal-600 dark:text-teal-300 dark:hover:text-teal-200"
                                  >
                                    App Store &#8599;
                                  </a>
                                </dd>
                              </>
                            )}
                          </div>
                        )}
                      </dl>
                    </div>
                  )}

                  {(overview || role) && sections.length > 0 && (
                    <div className="relative bg-gray-100 overflow-hidden flex-auto h-0.5 w-full mt-14"></div>
                  )}

                  {sections.map((section, i) => (
                    <div key={i}>
                      {(section.heading || section.paragraphs?.length > 0) && (
                        <div className="mt-14 max-w-2xl">
                          {section.heading && (
                            <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                              {section.heading}
                            </h2>
                          )}
                          {(section.paragraphs || []).map((p, j) => (
                            <p key={j} className="mt-6">
                              {p}
                            </p>
                          ))}
                        </div>
                      )}
                      {section.items?.length > 0 && (
                        <div className="mt-8 grid max-w-2xl gap-6">
                          {section.items.map((item, j) => (
                            <div
                              key={j}
                              className="border-l-2 border-teal-600/60 pl-5 dark:border-teal-400/60"
                            >
                              <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                                {item.title}
                              </h3>
                              <p className="mt-1">{item.text}</p>
                            </div>
                          ))}
                        </div>
                      )}
                      {section.steps?.length > 0 && (
                        <figure className="-mx-6 mt-12 bg-neutral-100 px-6 py-10 dark:bg-slate-900 sm:mx-0 sm:rounded-2xl sm:px-8">
                          <ol className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-4 sm:gap-x-0">
                            {section.steps.map((step, j) => (
                              <li
                                key={j}
                                className="relative flex flex-col items-center text-center sm:px-3"
                              >
                                <span className="mb-3 flex h-6 w-6 items-center justify-center rounded-full bg-teal-700 text-xs font-semibold text-white">
                                  {j + 1}
                                </span>
                                <img
                                  className="h-auto w-full max-w-[160px] drop-shadow-xl"
                                  src={step.src}
                                  alt={step.alt || ""}
                                  loading="lazy"
                                  decoding="async"
                                />
                                <p className="mt-4 text-sm font-semibold text-gray-900 dark:text-white">
                                  {step.label}
                                </p>
                                <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
                                  {step.text}
                                </p>
                                {j < section.steps.length - 1 && (
                                  <svg
                                    aria-hidden="true"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    className="absolute -right-2 top-[30%] hidden h-5 w-5 text-slate-400 sm:block"
                                  >
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      d="M5 12h14m-6-6l6 6-6 6"
                                    />
                                  </svg>
                                )}
                              </li>
                            ))}
                          </ol>
                        </figure>
                      )}
                      {section.screens?.length > 0 && (
                        <figure className="-mx-6 mt-12 bg-neutral-100 px-6 py-10 dark:bg-slate-900 sm:mx-0 sm:rounded-2xl sm:px-10">
                          <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto sm:justify-center sm:gap-6 sm:overflow-visible">
                            {section.screens.map((img, j) => (
                              <img
                                key={j}
                                className={`w-[42%] shrink-0 snap-center sm:w-0 sm:max-w-[220px] sm:flex-1 ${
                                  section.framed
                                    ? "h-auto drop-shadow-xl"
                                    : "aspect-[410/730] rounded-[1.25rem] object-cover object-top shadow-lg ring-1 ring-black/5"
                                }`}
                                src={img.src}
                                alt={img.alt || ""}
                                loading="lazy"
                                decoding="async"
                              />
                            ))}
                          </div>
                          {section.caption && (
                            <figcaption className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
                              {section.caption}
                            </figcaption>
                          )}
                        </figure>
                      )}
                      {(section.images || []).map((img, j) => (
                        <figure key={j} className="mt-12">
                          <img
                            className="aspect-auto rounded-xl bg-gray-50 object-cover"
                            src={img.src}
                            alt={img.alt || ""}
                            loading="lazy"
                            decoding="async"
                          />
                        </figure>
                      ))}
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
