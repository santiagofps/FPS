import Link from 'next/link';
import { LogoutButton } from '@/components/LogoutButton';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <aside className="md:w-60 md:flex-shrink-0 bg-brand text-white md:min-h-screen">
        <div className="px-6 py-4 flex items-center justify-between md:block border-b border-white/10">
          <div>
            <div className="text-lg font-bold">FPS</div>
            <div className="text-xs text-white/60">Property Ops</div>
          </div>
          <div className="md:hidden">
            <LogoutButton />
          </div>
        </div>
        <nav className="px-3 py-3 flex md:block gap-1 overflow-x-auto">
          <NavLink href="/dashboard">My Tasks</NavLink>
          <NavLink href="/dashboard/properties">Properties</NavLink>
          <NavLink href="/dashboard/pipeline">Pipeline</NavLink>
          <NavLink href="/dashboard/flow">Flow Map</NavLink>
        </nav>
        <div className="hidden md:block px-4 py-4 mt-auto">
          <LogoutButton />
        </div>
      </aside>
      <main className="flex-1 bg-slate-50">{children}</main>
    </div>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="block px-4 py-2 rounded-lg text-sm text-white/80 hover:bg-white/10 hover:text-white whitespace-nowrap"
    >
      {children}
    </Link>
  );
}
