import "./globals.css";

export const metadata = { title: "404: This page could not be found." };

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body>
        <main className="flex min-h-screen items-center justify-center gap-4">
          <h1 className="m-0 text-2xl">404</h1>
          <p>This page could not be found.</p>
        </main>
      </body>
    </html>
  );
}
