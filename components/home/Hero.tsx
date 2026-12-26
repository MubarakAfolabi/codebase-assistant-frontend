export default function Hero() {
  return (
    <section className="p-4 space-y-6">
      <h2 className="flex flex-col font-display text-5xl lg:text-6xl font-semibold">
        Ask the code.
        <span className="text-amber">Get the lines.</span>
      </h2>

      <p className="text-faint text-lg">
        Plain-English questions about{" "}
        <span className="text-ink font-mono">acme/shop-api</span>. Every answer
        points to the exact file and lines it came from.
      </p>
    </section>
  );
}
