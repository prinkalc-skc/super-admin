import "./globals.css";

import { LoaderProvider } from "./context/LoaderContext";
import TopLoader from "./components/TopLoader";

export default function RootLayout({ children }: any) {
  return (
    <html>
      <body>
        <LoaderProvider>
          <TopLoader />
          {children}
        </LoaderProvider>
      </body>
    </html>
  );
}