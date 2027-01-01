import { Link } from "react-router-dom";
import baloraIcon from "../img/apps/balora.png";
import pitstopIcon from "../img/apps/pitstop.png";
import horeaIcon from "../img/apps/horea.png";
import yaTocaIcon from "../img/apps/yatoca.png";

function BoltIcon(props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path
        d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
        className="fill-zinc-100 stroke-zinc-400 dark:fill-zinc-100/10 dark:stroke-zinc-500"
      />
    </svg>
  );
}

// Apps without a `version` are still being built and show the "Building" pill.
const apps = [
  {
    name: "Balora",
    version: "1.3.2",
    url: "/work/balora",
    appStore: "https://apps.apple.com/app/id6824035277",
    icon: baloraIcon,
  },
  {
    name: "Pitstop",
    version: "1.2",
    url: "/work/pitstop",
    appStore: "https://apps.apple.com/app/id6844060204",
    icon: pitstopIcon,
  },
  { name: "Horea", icon: horeaIcon },
  { name: "Ya Toca", icon: yaTocaIcon },
];

function BuildingPill() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-2.5 py-0.5 dark:bg-teal-900/30">
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-400 opacity-75"></span>
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-teal-500"></span>
      </span>
      <span className="text-xs font-medium text-teal-700 dark:text-teal-300">
        Building
      </span>
    </span>
  );
}

const linkClass =
  "text-teal-700 hover:text-teal-600 dark:text-teal-300 dark:hover:text-teal-200";

function AppRow({ app }) {
  return (
    <li className="flex items-center gap-4">
      <img
        src={app.icon}
        alt=""
        className="h-10 w-10 flex-none rounded-[0.6rem] shadow-md shadow-zinc-800/10"
      />
      <div className="flex-auto">
        <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
          {app.name}
        </p>
        {(app.url || app.appStore) && (
          <p className="flex gap-3 text-xs">
            {app.url && (
              <Link to={app.url} className={linkClass}>
                Case study &rarr;
              </Link>
            )}
            {app.appStore && (
              <a
                href={app.appStore}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                App Store &#8599;
              </a>
            )}
          </p>
        )}
      </div>
      {app.version ? (
        <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
          v{app.version}
        </span>
      ) : (
        <BuildingPill />
      )}
    </li>
  );
}

export default function Apps() {
  return (
    <div>
      <h2 className="flex justify-left text-base font-semibold text-zinc-900 dark:text-zinc-100">
        <BoltIcon className="h-6 w-6 flex-none" />
        <span className="ml-3">Apps</span>
      </h2>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        Apps I'm designing and building for iOS and Android.
      </p>

      <ul className="mt-6 space-y-4">
        {apps.map((app) => (
          <AppRow key={app.name} app={app} />
        ))}
      </ul>
    </div>
  );
}
