import { AuthProvider } from '@/contexts/AuthContext';
import { AccessibilityProvider } from '@/contexts/AccessibilityContext';
import { ThemeProvider } from '@/contexts/ThemeContext';
import './globals.css';
import './accessibility.css';

export const metadata = {
  title: 'Aware - Stay Secure',
  description: 'Learn, Share, Stay Secure',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>
          <AuthProvider>
            <AccessibilityProvider>
              {children}
            </AccessibilityProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
