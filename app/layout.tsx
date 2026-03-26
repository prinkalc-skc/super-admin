import "./globals.css";

import { LoaderProvider } from "./context/LoaderContext";
import TopLoader from "./components/TopLoader";

export default function RootLayout({ children }: any) {
  return (
    <html>
      <body className="bg-gray-100 dark:bg-gray-900">
        <LoaderProvider>
          <TopLoader />
          {children}
        </LoaderProvider>
      </body>
    </html>
  );
}