import { ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[60vh] flex-col items-start justify-center py-24">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 text-4xl font-extrabold text-navy-900 sm:text-5xl">This line isn&rsquo;t energised.</h1>
      <p className="mt-4 text-lg text-ink-500">The page you were looking for doesn&rsquo;t exist or has moved.</p>
      <div className="mt-8">
        <ButtonLink href="/">Back to home</ButtonLink>
      </div>
    </section>
  );
}
