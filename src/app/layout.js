import '../index.css';
import AppShell from '../components/AppShell';

export const metadata = {
  title: 'Around the U.S.',
  description: 'Around the U.S. — share photos from around the United States.',
  manifest: '/manifest.json',
  icons: {
    icon: '/favicon.svg',
  },
};

export const viewport = {
  themeColor: '#000000',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
