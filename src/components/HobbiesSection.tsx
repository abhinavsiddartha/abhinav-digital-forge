import { Film, Newspaper, Users, MessageSquare, Car, Dumbbell, Heart } from "lucide-react";
import Reveal from "./Reveal";

const hobbies = [
  { icon: Film, label: "Watching Movies" },
  { icon: Newspaper, label: "Reading Newspaper" },
  { icon: Users, label: "Group Discussions" },
  { icon: MessageSquare, label: "Debate" },
  { icon: Car, label: "Driving" },
  { icon: Dumbbell, label: "Physical Fitness" },
];

const HobbiesSection = () => (
  <section id="hobbies" className="py-20 px-6">
    <div className="max-w-5xl mx-auto">
      <Reveal className="text-center mb-10">
        <span className="section-badge">
          <Heart className="w-3.5 h-3.5" /> Beyond Code
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-gradient">Hobbies</h2>
      </Reveal>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
        {hobbies.map((h, idx) => (
          <Reveal key={h.label} delay={idx * 55}>
            <div className="section-card hover-glow flex flex-col items-center justify-center py-6 px-3 gap-3 group cursor-default h-full">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-accent/15 group-hover:border-accent/40 transition-colors">
                <h.icon className="w-6 h-6 text-accent group-hover:scale-110 transition-transform duration-300" />
              </div>
              <span className="text-foreground/90 text-xs font-medium text-center leading-tight">
                {h.label}
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default HobbiesSection;
