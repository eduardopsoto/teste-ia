import './globals.css';

export const metadata = {
  title: 'Página Inicial',
  description: 'Lista de nomes',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
