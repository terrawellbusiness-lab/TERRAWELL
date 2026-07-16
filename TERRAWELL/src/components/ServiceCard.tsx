import Link from "next/link";
import type { Service } from "@/data/services";
import { serviceIcons, IconArrow } from "@/components/Icons";

/** Service card used on the home page and the services overview. */
export function ServiceCard({ service }: { service: Service }) {
  const Icon = serviceIcons[service.icon];
  return (
    <article className="group relative flex flex-col rounded-2xl border border-line bg-white p-7 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-green-500/50 hover:shadow-card-hover">
      <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-mist text-navy-800 transition-colors group-hover:bg-green-100 group-hover:text-green-700">
        <Icon className="h-6 w-6" />
      </span>
      <h3 className="mt-5 text-[19px] font-bold tracking-tight text-navy-950">
        <Link href={service.href} className="after:absolute after:inset-0">
          {service.fullTitle ?? service.title}
        </Link>
      </h3>
      <p className="mt-3 flex-1 text-[14.5px] leading-relaxed text-slate">
        {service.summary}
      </p>
      <span className="mt-6 inline-flex items-center gap-2 text-[14px] font-semibold text-blue-600 transition-colors group-hover:text-navy-950">
        Discuss This Service
        <IconArrow className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </span>
    </article>
  );
}
