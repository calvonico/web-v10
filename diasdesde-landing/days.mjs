// What each card says for a given wear, in the app's own words.
const days = (n) => (n === 1 ? "1 día" : `${n} días`);
const since = (every) => (d) => {
  const n = Math.round(d * every), left = every - n;
  return {
    wear: n / every,
    before: n ? "hace" : "",
    number: n || "Hoy",
    unit: n ? (n === 1 ? "día" : "días") : "",
    status: left > 0 ? (left === 1 ? "Falta 1 día" : `Faltan ${days(left)}`) : left === 0 ? "Para hoy" : `${days(-left)} de retraso`,
  };
};
export const cards = {
  sheets: since(14),
  cat: since(30),
  tooth: (d) => {
    const c = since(365)(d);
    return 365 - Math.round(d * 365) <= 30 ? { ...c, status: "Pide cita" } : c;
  },
  pills: (d) => {
    const n = Math.max(2, 30 - Math.round(d * 26));
    return { wear: n, before: "", number: n, unit: "por tomar", status: n <= 7 ? "Ve comprando otra caja" : "Falta la de hoy" };
  },
  dni: (d) => {
    const months = Math.max(1, Math.round((1 - d) * 120));
    const years = Math.floor(months / 12);
    const now = new Date();
    const end = new Date(now.getFullYear(), now.getMonth() + months, 1).toLocaleDateString("es", { month: "long", year: "numeric" });
    return {
      wear: d,
      before: "",
      number: years || months,
      unit: `${years ? (years === 1 ? "año" : "años") : months === 1 ? "mes" : "meses"} de validez`,
      status: months <= 3 ? `Renuévalo: vence en ${end}` : `Vence en ${end}`,
    };
  },
};
export const picture = (art, name, wear) => (name === "pills" ? art.pills(wear, 30) : art[name](Math.min(1.15, wear)));
