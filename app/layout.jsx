import './globals.css';

export const metadata = {
  title: '\u00EA',
  description: 'Minimal app displaying \u00EA',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
