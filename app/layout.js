import './globals.css';

export const metadata = {
  title: 'Em Construção - teste-ia',
  description: 'Reconstruindo o teste-ia',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
