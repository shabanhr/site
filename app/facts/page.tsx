import { constructMetadata } from "@/lib/metadata";

const facts = [
  "I got my first client on my last high school exam day.",
  "I became the CEO of a US company at 19.",
  "I registered that company myself, so I gave myself the job.",
  "I'm 103% addicted to technology.",
  "I track my diet like I track my code.",
  "I can play one song on repeat until it's worn out.",
  "My lifetime clothing supply would be plain black t-shirts.",
  "Black is my favorite color.",
  "If it comes in black, I'm buying it.",
  "Skydiving is on my bucket list.",
  "Deep-sea diving is also on my bucket list.",
  "I love hiking mountain trails.",
  "I took my first solo trip at 19.",
  "I'm a food connoisseur.",
  "I'll try any food, from street stalls to fine dining.",
  "Spider-Man is one of the best superheroes.",
  "My favorite singer is Atif Aslam.",
  "I'm single, and I'm not shy about wanting a girlfriend.",
  "I have 0 tattoos and 0 piercings.",
  "I never drink or smoke.",
  "Upper-body days are my favorite at the gym.",
  "I always play music at the gym.",
  "People say I'm not normal, and I take it as a compliment.",
  "I don't believe in superstitions.",
  "My friends call me a nerd for ignoring superstitions.",
  "I question everything.",
  "I keep digging until I find the best solution.",
  "I take big risks, even though some of them fail.",
  "I don't quit on my goals.",
  "I'm learning to say no.",
  "I love meeting new people.",
  "I'm an extrovert.",
  "I love creating content for my audience.",
  "I'm working toward becoming a social influencer.",
  "I want to get rich by making people happier and healthier.",
  "I love helping people reach their goals.",
  "I can't stand it when people litter.",
  "I speak Punjabi, Urdu, and English.",
  "I chose not to go to university.",
  "I love being fit.",
  "I try to stay positive.",
];

export const metadata = constructMetadata({
  url: "/facts",
  description: "A running list of things that are true about Shaban Haider.",
  title: "Facts",
});

export default function FactsPage() {
  return (
    <div className="flex h-full flex-col gap-16">
      <div className="cpx">
        <p className="text-muted-foreground">
          Things that are true about me. None of them are ranked.
        </p>
      </div>
      <ol className="cpx">
        {facts.map((fact, index) => (
          <li
            className="flex items-baseline gap-4 border-b py-4 last:border-b-0"
            key={fact}
          >
            <span
              aria-hidden="true"
              className="text-muted-foreground w-6 shrink-0 font-mono text-xs tabular-nums"
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <p className="leading-relaxed">{fact}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
