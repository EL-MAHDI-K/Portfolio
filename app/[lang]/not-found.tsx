import Link from "next/link";

export default function NotFound() {
  return (
    <section className="night">
      <div className="wrap py-28">
        <p className="stage">Rx · 404</p>
        <h1 className="mt-6 text-[clamp(40px,7vw,90px)] uppercase">No signal.</h1>
        <p className="mt-4 text-white/70">The page you are looking for does not exist. · Cette page n&apos;existe pas.</p>
        <div className="mt-8 flex gap-3">
          <Link href="/en" className="btn btn-signal">Home</Link>
          <Link href="/fr" className="btn btn-line text-white">Accueil</Link>
        </div>
      </div>
    </section>
  );
}
