import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Features />

      {/* Additional Content Section for "Pissu Hadena" feel - Parallax or big text */}
      <section className="py-32 bg-[#001133] relative overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary-blue/20 via-transparent to-transparent opacity-30 animate-pulse" />
        <div className="container mx-auto px-4 text-center z-10">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tight">
            Peace of Mind, <br />
            <span className="text-primary-blue">Redefined.</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-12">
            Join thousands of families trusting SoterCare for their loved ones.
          </p>
          <button className="px-12 py-4 bg-white text-secondary-blue font-bold rounded-full text-xl hover:scale-105 transition-transform shadow-[0_0_40px_rgba(255,255,255,0.3)]">
            Pre-order Your Kit
          </button>
        </div>
      </section>

      <Footer />
    </main>
  );
}
