export default function Home() {
  return (
    <main className="min-h-screen bg-[#F5F4EC] text-[#050505]">
      {/* Navigation Bar */}
      <nav className="flex items-center justify-between px-8 py-6">
        <div className="text-2xl font-bold" style={{ fontFamily: "'Times New Roman', serif" }}>
          N.
        </div>
        <div className="flex gap-8">
          <button className="hover:opacity-70 transition-opacity">Home</button>
          <button className="hover:opacity-70 transition-opacity">About</button>
          <button className="hover:opacity-70 transition-opacity">Resume</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-8 py-20">
        <h1 className="text-[32px] font-light leading-tight max-w-4xl">
          Hi, i&apos;m Brooke, a UX designer creating experiences that feel effortless.
        </h1>
      </section>
    </main>
  );
}
