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
          heading: "How it started",
          paragraphs: [
            "I'd always had the same problem with my cars: the details that come in the manual, I never remember them. I'd write them down in a notes app, on scraps of paper, in a notebook. Recently something went wrong with my car and I needed to know which coolant it takes and which oil the manufacturer recommends. I kept asking an AI so I wouldn't forget.",
            "Over those same weeks I had an oil and filter change, a cabin filter and new tyres. That's when it clicked: I wanted a really simple app to write down each service, remind me when the next one is due, track what I spend on each thing, and log every fill-up.",
          ],
        },
        {
          heading: "The problem",
          paragraphs: [
            "Everything about my car was scattered: manual details, receipts, dates, litres, costs. I wanted it all in one place, and I wanted it to tell me things, not just store them. I didn't try other apps first. I was already excited to build mine, so I jumped straight in.",
          ],
        },
        {
          heading: "Decisions",
          items: [
            {
              title: "A road, not a list",
              text: "I'm a designer, so I didn't want it to be one more app for taking notes. The plan is a road where your car drives along and runs into each service as it gets closer.",
            },
            {
              title: "Small on purpose",
              text: "It does one specific thing and does it well. You can add your plate, styled for where you live, as a fun detail. Mostly you use it at the pump, and every couple of weeks to update the kilometres.",
            },
            {
              title: "Free to use, one payment to unlock more",
              text: "There are no running costs, so there's no subscription. You can use it just to log things at no cost, and a single payment adds extras that are really useful.",
            },
          ],
        },
        {
          heading: "A trip with Pitstop",
          steps: [
            { label: "Add your car", text: "Name, kilometres and, if you like, the plate.", src: garage, alt: "Garage with a car and a motorcycle" },
            { label: "Update the odometer", text: "Every couple of weeks, or at each fill-up.", src: vehicle, alt: "Vehicle screen with the odometer" },
            { label: "See what's coming", text: "The plan warns you by distance or by time.", src: plan, alt: "Maintenance plan drawn as a road" },
            { label: "Log what you did", text: "Services and fill-ups, with their cost.", src: history, alt: "Service history" },
          ],
        },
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
          heading: "What surprised me",
          paragraphs: [
            "A lot of people downloaded it, and fast. I think it's because it's so simple: it does one specific thing and does it well.",
            "They also told me what to add. PDF export and electric cars both came from that feedback, and both arrived in later updates. Electric cars and hybrids are already in, and since version 1.1 the app is also available in French, German, Italian and Portuguese.",
            "I use it at very specific moments, when I fill up and every couple of weeks to log the kilometres. It's not an app you're constantly opening, which is why it's free with a single payment. Next up: everyday expenses like parking and tolls, importing from other apps, a quicker setup for cars that already have some history, and a home screen widget.",
          ],
        },
      ]}
    />
  );
}
