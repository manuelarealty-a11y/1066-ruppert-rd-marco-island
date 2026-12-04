export function OpenHouseBanner() {
  return (
    <section className="w-full bg-[#0F2B3D] px-6 py-6 text-center text-white md:py-7">
      <p className="text-lg font-bold tracking-[0.18em] text-amber-400 sm:text-xl md:text-2xl">
        OPEN HOUSE — Sunday, December 6, 1–4 PM
      </p>
      <p className="mt-2 text-sm font-light text-white/90 sm:text-base">
        1066 Ruppert Rd, Marco Island · $2,750,000 — Come see it in person!
      </p>
      <a
        href="#gallery"
        className="mt-4 inline-block rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-amber-400"
      >
        View Photos &amp; Details
      </a>
    </section>
  );
}
