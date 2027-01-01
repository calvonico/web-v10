import icon from "../img/apps/yatoca.png";
import { Privacy, Support } from "../components/appPages";

// Support and privacy pages for the "days since" iOS app, linked from it. The
// name is provisional: the address uses the app's fixed identifier, so only
// `name` has to change. The app is in Spanish only, and so are the pages.

const app = { name: "Ya Toca", icon, home: () => "/diasdesde", privacy: "/diasdesde/privacy" };

const support = {
  title: "Soporte",
  intro: "¿Algo no funciona? ¿Tienes una duda o una idea? Escríbeme y te respondo yo.",
  write: "Escribir un correo",
  tip: `Si algo falla, dime qué modelo de iPhone usas, la versión de iOS y la de ${app.name} (está al final de Ajustes, dentro de la app).`,
  faqTitle: "Preguntas frecuentes",
  faq: [
    {
      q: "No me llegan los avisos",
      a: `Revisa que estén permitidos en Ajustes › Notificaciones › ${app.name}, que la tarjeta tenga «Avisos» activado y que no los silencie un modo de concentración.`,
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
      q: "¿Cómo cancelo la suscripción?",
      a: "En Ajustes, dentro de la app, pulsa «Gestionar». Puedes seguir usándola sin límite hasta que termine el año que pagaste.",
    },
    {
      q: "Ya pagué, pero la app me sigue limitando a 3 tarjetas",
      a: "En Ajustes, dentro de la app, pulsa «Quitar el límite» y después «Restaurar compra». Usa la misma cuenta de Apple con la que pagaste.",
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
  privacyLink: "Política de privacidad",
};

const privacy = {
  title: "Política de privacidad",
  intro: `${app.name} es una app para recordar cuánto hace que hiciste algo y cuándo es lo próximo. Lo que apuntas es tuyo: no hay cuentas, ni publicidad, ni rastreo, y yo no puedo verlo.`,
  sections: [
    {
      heading: "Lo que guardas en la app",
      paragraphs: [
        "Las tarjetas, sus nombres, las fechas, las horas, las cantidades y el historial se guardan en tu iPhone. No se envían a ningún servidor mío, porque no tengo ninguno.",
        "De los documentos, como el DNI o el pasaporte, la app solo te pide la fecha en la que vencen. No pide el número ni una foto.",
      ],
    },
    {
      heading: "Salud",
      paragraphs: [
        "Las tarjetas de Salud, como pastillas, tratamientos, vacunas o pruebas médicas, se guardan en tu iPhone y la app no las copia a iCloud. Tampoco lee ni escribe en la app Salud de Apple.",
        "Puedes ocultar el nombre de una tarjeta para que no aparezca en los avisos ni en el widget.",
      ],
    },
    {
      heading: "Copia en iCloud",
      paragraphs: [
        "Si tienes la sesión iniciada en iCloud, las demás tarjetas se copian en el espacio privado de la app dentro de tu cuenta. Sirve para recuperarlas si cambias de iPhone. Yo no tengo acceso, y ese almacenamiento se rige por la política de privacidad de Apple.",
        "Aparte, si haces copias de seguridad de todo el iPhone, esas copias las gestiona Apple y pueden incluir los datos de la app, también los de Salud.",
      ],
    },
    {
      heading: "Avisos",
      paragraphs: ["Los avisos se programan en tu iPhone. No pasan por ningún servidor mío."],
    },
    {
      heading: "Compras",
      paragraphs: ["Las compras las procesa Apple. No recibo tus datos de pago."],
    },
    {
      heading: "Estadísticas e informes de fallos",
      paragraphs: [
        "La app no lleva ninguna herramienta de analítica. Apple me muestra datos generales, como el número de descargas, y puede enviarme informes de fallos si aceptaste compartirlos con los desarrolladores en los ajustes del iPhone. Nada de eso me dice quién eres ni qué apuntas.",
      ],
    },
    {
      heading: "Si me escribes",
      paragraphs: [
        "Si me mandas un correo, veo tu dirección y lo que me cuentes. Lo uso solo para responderte, y puedes pedirme que lo borre.",
      ],
    },
    {
      heading: "Borrar tus datos",
      paragraphs: [
        "Abre una tarjeta y pulsa «Quitar»: se borra del iPhone y de la copia en iCloud. Si desinstalas la app, se borra todo lo del iPhone, pero la copia en iCloud se queda en tu cuenta. Para borrarla también, quita las tarjetas antes de desinstalar.",
      ],
    },
    {
      heading: "Cambios en esta política",
      paragraphs: ["Si algo cambia, actualizaré esta página y la fecha de abajo."],
    },
  ],
  contact: "¿Dudas? Escríbeme a",
  updated: "Última actualización",
};

export default function DiasDesdePage({ page }) {
  return page === "support" ? (
    <Support app={app} copy={support} lang="es" />
  ) : (
    <Privacy app={app} copy={privacy} updated="1 de enero de 2027" lang="es" />
  );
}
