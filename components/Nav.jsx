'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, TrendingUp, Users, Settings, ShieldAlert, LogOut } from 'lucide-react';
import Wave from './Wave';
import { clearToken } from '@/lib/api';

const LINKS = [
  { href: '/', label: 'Tableau de bord', Icon: LayoutDashboard },
  { href: '/revenus', label: 'Revenus & audience', Icon: TrendingUp },
  { href: '/comptes', label: 'Comptes', Icon: Users },
  { href: '/moderation', label: 'Modération', Icon: ShieldAlert },
  { href: '/parametres', label: 'Paramètres du site', Icon: Settings }
];

export default function Nav() {
  const path = usePathname();
  const router = useRouter();
  if (path === '/login') return null;
  return (
    <nav className="side">
      <div className="brand">
        <Wave size={34} />
        <div><b>Backstage</b><span>Looply · Gestion</span></div>
      </div>
      {LINKS.map(l => (
        <Link key={l.href} href={l.href} className={'nav-btn' + (path === l.href ? ' active' : '')}>
          <l.Icon size={17} />{l.label}
        </Link>
      ))}
      <button className="nav-btn" style={{ marginTop: 'auto', background: 'none', border: 'none', width: '100%', textAlign: 'left' }}
        onClick={() => { clearToken(); router.push('/login'); }}>
        <LogOut size={17} />Déconnexion
      </button>
    </nav>
  );
}
