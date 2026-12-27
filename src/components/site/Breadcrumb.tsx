import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export function Breadcrumb({ current }: { current: string }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="mb-6 flex items-center gap-2 font-mono text-xs text-gray-500"
    >
      <Link
        href="/"
        className="flex items-center gap-1 transition-colors hover:text-forest-dark"
      >
        <ArrowLeft size={13} aria-hidden="true" />
        Home
      </Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page" className="font-bold text-forest-800">
        {current}
      </span>
    </nav>
  );
}
