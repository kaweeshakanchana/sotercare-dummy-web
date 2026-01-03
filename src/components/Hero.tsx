import Scene from "./3d/Scene";

export default function Hero() {
    return (
        <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-[#001133]">
            <div className="absolute inset-0">
                <Scene />
            </div>

            {/* Overlay Gradient for readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#001133] via-transparent to-transparent pointer-events-none" />

            <div className="relative z-10 text-center px-4 max-w-6xl mx-auto space-y-8 mt-10">
                <div className="inline-block px-4 py-1.5 rounded-full border border-primary-blue/30 bg-primary-blue/10 backdrop-blur-sm text-primary-blue text-sm font-medium tracking-wider uppercase mb-4 animate-[fadeInUp_0.8s_ease-out]">
                    Next Gen Elderly Monitoring
                </div>

                <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-white animate-[fadeInUp_0.8s_ease-out_0.2s_both]">
                    Safety Beyond <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-blue to-accent-teal">
                        Boundaries
                    </span>
                </h1>

                <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto leading-relaxed animate-[fadeInUp_0.8s_ease-out_0.4s_both]">
                    Experience the future of care with SoterCare's Smart Wrist & Thigh Bands. Real-time vital & motion detection.
                </p>

                <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8 animate-[fadeInUp_0.8s_ease-out_0.6s_both]">
                    <button className="group relative px-8 py-4 bg-primary-blue rounded-full text-white font-semibold text-lg overflow-hidden transition-transform hover:scale-105 shadow-[0_0_20px_rgba(0,102,255,0.5)]">
                        <span className="relative z-10">Get Started</span>
                        <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                    </button>

                    <button className="px-8 py-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-full text-white font-semibold text-lg hover:bg-white/10 transition-all hover:scale-105">
                        View Features
                    </button>
                </div>
            </div>
        </section>
    );
}
