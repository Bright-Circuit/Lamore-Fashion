import '../styles/globals.css';
import QueryProvider from '../providers/QueryProvider';
import ThemeProvider from '../providers/ThemeProvider';
import FloatingSnackbar from '../components/layout/FloatingSnackbar';

export const metadata = {
  title: 'Lamore - Premium Fashion & Luxury Apparel',
  description: 'Premium fashion and luxury apparel for the modern individual',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <QueryProvider>
          <ThemeProvider>
            {children}
            <FloatingSnackbar />
          </ThemeProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
