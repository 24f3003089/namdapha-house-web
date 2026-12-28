import Link from "next/link";
import { ArrowRight, BookOpen, CalendarDays, Users, UsersRound } from "lucide-react";

const ESSENTIALS = [
  {
    href: "/events",
    title: "Events & arena",
    sub: "Competitions, scrimmages & meetups",
    icon: CalendarDays,
  },
  {
    href: "/events#communities",
    title: "11 communities",
    sub: "Tech, arts, esports & literary",
    icon: UsersRound,
  },
  {
    href: "/resources",
    title: "Student resources",
    sub: "PYQs, notes, CGPA & grade tools",
    icon: BookOpen,
  },
  {
    href: "/council",
    title: "House council",
    sub: "Officers, archives & city chapters",
    icon: Users,
  },
] as const;

export function StudentEssentials() {
  return (
    <section
      aria-labelledby="essentials-title"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
    >
      <h2
        id="essentials-title"
        className="mb-6 font-display text-[clamp(1.875rem,3.2vw,2.5rem)] font-medium leading-tight tracking-tight text-ivory"
      >
        Student essentials
      </h2>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {ESSENTIALS.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="card-dark card-dark-hover group flex items-center gap-4"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gold-500/12 text-saffron">
                <Icon size={20} aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[17px] font-semibold text-ivory group-hover:text-saffron">
                  {item.title}
                </span>
                <span className="mt-0.5 block text-sm text-muted-dark">
                  {item.sub}
                </span>
              </span>
              <ArrowRight
                size={18}
                aria-hidden="true"
                className="shrink-0 text-saffron transition-transform group-hover:translate-x-1"
              />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
