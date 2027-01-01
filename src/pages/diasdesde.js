import icon from "../img/apps/yatoca.png";
import { Support } from "../components/appPages";

// Support page for the "days since" iOS app, linked from its settings. The
// name is provisional: the address uses the app's fixed identifier, so only
// `name` has to change. The app is in Spanish only, and so is the page.

const app = { name: "Ya toca", icon };

const copy = {
  title: "Soporte",
  intro: "¿Algo no funciona, tienes una idea o una pregunta? Escríbeme y te respondo personalmente.",
  write: "Escribir a soporte",
  tip: `Si es un problema, cuéntame qué modelo de iPhone usas, la versión de iOS y la de ${app.name} (está al final de Ajustes, dentro de la app).`,
  faqTitle: "Preguntas frecuentes",
  faq: [
    {
      q: "No me llegan los avisos",
      a: `Revisa que estén permitidos en Ajustes › Notificaciones › ${app.name}, que la tarjeta tenga el aviso activado y que un modo de concentración no los esté silenciando.`,
    },
    {
      q: "¿Dónde se guardan mis datos?",
      a: `En tu iPhone. Si tienes la sesión iniciada en iCloud, también hay una copia en tu cuenta, menos lo de Salud, que se queda solo en el iPhone. ${app.name} no tiene servidores ni cuentas propias.`,
    },
    {
      q: "Cambié de iPhone, ¿cómo recupero todo?",
      a: "Instala la app en el nuevo con la misma cuenta de iCloud. Tus tarjetas vuelven solas, aunque pueden tardar un momento. Las de Salud no se copian: tendrás que añadirlas otra vez.",
    },
    {
      q: "¿Cada cuánto debo hacerme una prueba o tomar un medicamento?",
      a: "Eso te lo dice tu médico. La app solo te recuerda las fechas y las horas que tú pones.",
    },
    {
      q: "¿Cómo borro mis datos?",
      a: "Abre cada tarjeta y pulsa «Quitar»: se borra del iPhone y de la copia en iCloud. Si solo desinstalas la app, la copia se queda en tu cuenta por si vuelves.",
    },
  ],
};

export default function DiasDesdePage() {
  return <Support app={app} copy={copy} lang="es" />;
}
