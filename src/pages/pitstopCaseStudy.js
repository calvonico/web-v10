import CaseStudy from "../components/CaseStudy";
import hero from "../img/work/pitstop/pitstop-hero.png?as=webp&width=1600";
import garage from "../img/work/pitstop/enmarcadas/01-garage.png?as=webp&width=480";
import vehicle from "../img/work/pitstop/enmarcadas/02-vehicle.png?as=webp&width=480";
import plan from "../img/work/pitstop/enmarcadas/03-plan.png?as=webp&width=480";
import history from "../img/work/pitstop/enmarcadas/04-history.png?as=webp&width=480";
import costs from "../img/work/pitstop/enmarcadas/05-costs.png?as=webp&width=480";
import pro from "../img/work/pitstop/enmarcadas/06-pro.png?as=webp&width=480";

// Case study for Pitstop. The app's privacy and support pages live in
// pages/pitstop.js; this one is the portfolio page at /work/pitstop.
export default function PitstopCaseStudy() {
  return (
    <CaseStudy
      title="Pitstop"
      subtitle="Car & motorcycle maintenance for iPhone"
      hero={hero}
      overview="Vehicle maintenance usually lives in three places: a sticker on the windscreen, a folder of invoices and your memory. Pitstop puts it all in one place, for cars and motorcycles alike, and tells you what's coming before it's late. I designed it and built it myself, from the maintenance logic to the pixel-art intro. It works without an account: everything stays on your iPhone."
      role="Designer & developer"
      responsibilities="Product - UI design - iOS development"
      appStore="https://apps.apple.com/app/id6844060204"
      sections={[
        {
          heading: "The road ahead",
          paragraphs: [
            "Most maintenance apps make you set every reminder by hand. Pitstop starts from a plan instead: oil, filters, brakes, tyres, inspection and insurance, each with an interval in distance and in time. A vehicle bought new starts up to date, so there's nothing to fill in on day one.",
            "Every time you update the odometer, Pitstop learns how much you actually drive and turns distance into dates. So the heads-up for the next oil change comes in days, not in a number of kilometres you have to work out yourself.",
            "The plan is drawn as a road, with today at the top and each job further along as it gets closer. The whole look comes from the road: concrete greys, asphalt, lane-marking yellow, and an odometer with drums like a real one.",
          ],
          screens: [
            { src: garage, alt: "Garage with a car and a motorcycle and their next service" },
            { src: vehicle, alt: "Vehicle screen with the odometer drums and fuel summary" },
            { src: plan, alt: "Maintenance plan drawn as a road" },
          ],
          framed: true,
        },
        {
          heading: "Records & costs",
          paragraphs: [
            "Each service gets its date, mileage, shop and cost, with the invoice photo or PDF attached. Fill-ups keep the amount, price and fuel type, and consumption works itself out.",
            "The costs screen adds it all up: per month, per kilometre or mile, and split between maintenance and fuel. And when it's time to sell, the whole history exports as a PDF to show the buyer how the car was looked after.",
          ],
          screens: [
            { src: history, alt: "Service history with dates, mileage, shops and costs" },
            { src: costs, alt: "Cost summary per month and per mile, with a monthly chart" },
            { src: pro, alt: "Pitstop Pro, a one-time purchase" },
          ],
          framed: true,
        },
        {
          heading: "Yours, not mine",
          paragraphs: [
            "Pitstop has no accounts, no analytics and no servers. The data stays on the phone, with an optional private backup in your own iCloud.",
            "No servers also means no running costs, so there's no subscription either. Pitstop is free for one vehicle, and a single Pro purchase unlocks the rest: unlimited vehicles, the sale report, invoices and the cost summary. The backup stays free, because losing your history shouldn't be a paid problem.",
          ],
        },
        {
          heading: "What's next",
          paragraphs: [
            "Pitstop 1.0 is out on the App Store. Electric cars and hybrids have already arrived as an update, and French, German, Italian and Portuguese come with the next build. After that: everyday expenses like parking and tolls, importing from other apps, a quicker setup for cars that already have some history, and a home screen widget.",
          ],
        },
      ]}
    />
  );
}
