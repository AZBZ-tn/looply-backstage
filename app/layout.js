import './globals.css';
import Nav from '@/components/Nav';
import PwaRegister from './pwa/PwaRegister';

export const metadata = {
  title: 'Looply Backstage',
  description: 'Gestion technique et opérationnelle de Looply',
  manifest: '/manifest.json'
};
export const viewport = { themeColor: '#0B1F1B' };

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <div className="shell">
          <Nav /><PwaRegister />
          <main className="main">{children}</main>
        </div>
      </body>
    </html>
  );
}
