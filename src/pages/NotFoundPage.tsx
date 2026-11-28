import Container from "@/components/layout/Container";
import Navbar from "@/sections/navbar";

export default function NotFoundPage() {
  return (
    <>
      <Navbar />
      <main className="py-20">
        <Container>
          <p className="text-sm font-semibold uppercase tracking-widest text-neutral-500">
            404
          </p>
          <h1 className="mt-4 text-4xl font-bold">Page not found</h1>
          <p className="mt-4 text-neutral-400">
            The page may have moved, or the address may be incorrect.
          </p>
          <a
            href="/"
            className="mt-8 inline-flex rounded-lg border border-neutral-700 px-5 py-3 transition-colors hover:bg-neutral-800"
          >
            Back to home
          </a>
        </Container>
      </main>
    </>
  );
}
