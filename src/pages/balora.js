import CaseStudy from "../components/CaseStudy";
import hero from "../img/work/balora/balora-hero.png?as=webp&width=1600";
import today from "../img/work/balora/enmarcadas/01-hoy.png?as=webp&width=480";
import mealDetail from "../img/work/balora/enmarcadas/03-detalle.png?as=webp&width=480";
import mealReview from "../img/work/balora/enmarcadas/04-valoracion.png?as=webp&width=480";
import training from "../img/work/balora/enmarcadas/05-entreno.png?as=webp&width=480";
import workout from "../img/work/balora/enmarcadas/06-entreno-detalle.png?as=webp&width=480";
import share from "../img/work/balora/enmarcadas/10-compartir.png?as=webp&width=480";
import trends from "../img/work/balora/enmarcadas/07-tendencias.png?as=webp&width=480";
import charts from "../img/work/balora/enmarcadas/08-graficos.png?as=webp&width=480";
import weekly from "../img/work/balora/enmarcadas/09-resumen-semana.png?as=webp&width=480";

export default function Balora() {
  return (
    <CaseStudy
      title="Balora"
      subtitle="Food & training tracker for iPhone"
      hero={hero}
      overview="I couldn't find an app that connected two worlds: tracking what I eat and tracking my progress at the gym. So I built my own, gave it a personality and designed it for my needs first, pretty sure I'm not the only one who needs this. I designed the interface and I'm building it myself, and every idea gets tested on my own phone first."
      role="Designer & developer"
      responsibilities="Product - UI design - iOS development"
      website="https://getbalora.app"
      appStore="https://apps.apple.com/app/id6824035277"
      sections={[
        {
          heading: "How it started",
          paragraphs: [
            "I'd been trying to build a nutrition app for a long time. Then I got serious about my health: I needed to lose weight, so I started training, joined Deka in Spain and began to compete. That's over a year of paying attention to what I eat and tracking every exercise and how much I lift.",
            "The problem was that every app did one thing. Some were for nutrition, others for training. So I thought: why not build my own, one that puts both in the same place and makes the tracking easier?",
          ],
        },
        {
          heading: "The problem",
          paragraphs: [
            "I barely found apps that did both. Each one specializes in a single topic, and I needed both to cross the data and see how I was improving, nutritionally and physically.",
          ],
        },
        {
          heading: "Decisions",
          items: [
            {
              title: "A score instead of a log",
              text: "I didn't want another calorie counter. A daily score out of 100 lets you see at a glance how you're eating today, and how the week is going.",
            },
            {
              title: "Log after, not during",
              text: "I do functional training and weights with a personal trainer, so my phone isn't in my hand. No timers, no rest counters: I write everything down after class.",
            },
            {
              title: "An app you don't live in",
              text: "Log when you finish eating, or take a photo and log it later. Then check the trends to see how your day and your week are going.",
            },
          ],
        },
        {
          heading: "A day with Balora",
          steps: [
            { label: "Log a meal", text: "When you finish eating, or later from a photo.", src: mealDetail, alt: "Meal detail" },
            { label: "See your score", text: "One number for the day, and what to fix next.", src: today, alt: "Today screen with the daily score" },
            { label: "Log your workout", text: "After class, with last time's numbers in sight.", src: workout, alt: "Workout detail" },
            { label: "Check the trends", text: "Weight, week and records in one place.", src: trends, alt: "Trends screen" },
          ],
        },
        {
          heading: "Food",
          paragraphs: [
            "Logging food is boring, so the app has to give you something back right away. Each day gets a score out of 100, and right under it, one thing to fix. Not ten warnings, just the next move: fiber is what would help you most right now, you're 21 g short.",
            "Every meal gets its own score too, plus a short AI review that says what's good about it and what's missing. Usually it's something small, like adding a piece of fruit.",
            "Coffee counts too: a caffeine counter keeps track of the day's total.",
          ],
          screens: [
            { src: today, alt: "Today screen with the daily score and macros" },
            { src: mealDetail, alt: "Meal detail with calories, macros and score" },
            { src: mealReview, alt: "AI review and nutrition breakdown of a meal" },
          ],
          framed: true,
        },
        {
          heading: "Training",
          paragraphs: [
            "Most gym apps assume your phone is in your hand between sets, with timers and rest counters everywhere. Mine stays in the locker. So Balora is built for logging after the workout: each exercise shows what I lifted last time, so filling in the session takes a couple of minutes and I can see right away if I improved.",
            "Every time I beat a previous mark, Balora logs it as a record. The month fills up with dots for every day I trained, and at the end of the week the records turn into a card I can share. It's a small thing, but it makes it a lot harder to skip a Monday.",
          ],
          screens: [
            { src: training, alt: "Training screen with consistency calendar and workouts" },
            { src: workout, alt: "Workout detail with sets and reps" },
            { src: share, alt: "Weekly share card with personal records" },
          ],
          framed: true,
        },
        {
          heading: "Trends",
          paragraphs: [
            "This is where food and training meet. How far I am from my goal weight and, at this pace, when I'll get there. How the week went in calories and score.",
            "And instead of another chart, a summary that reads like a friend catching you up: you broke 10 records this week, including bench press.",
            "The newest piece is Real Spend. Calorie targets usually come from a formula, and formulas guess. Balora compares the meals I log with what the scale says, works out how much I actually burn, and recalculates the plan as it goes. The more I use it, the closer the plan gets to reality.",
          ],
          screens: [
            { src: trends, alt: "Trends screen with weight goal progress" },
            { src: charts, alt: "Weekly calories and score charts" },
            { src: weekly, alt: "Weekly summary" },
          ],
          framed: true,
        },
        {
          heading: "Still iterating",
          paragraphs: [
            "It never works the first time. The more I use it, the more friction I find in the menus and in where things are placed, so Balora keeps changing. The latest version added achievements, because some of it should just be fun.",
            "I use it every day. I like how it's made and how it works for me, I like seeing myself lift more weight in every exercise, and I log my weight and the percentage of progress toward my goal. Next up: monthly reviews, and whatever my own training asks for after that.",
          ],
        },
      ]}
    />
  );
}
