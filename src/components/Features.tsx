import { Activity, Droplets, HeartPulse, ShieldCheck, Thermometer, Footprints } from "lucide-react";

const features = [
    {
        title: "Vital Signs",
        description: "Precision wrist monitoring for heart rate, blood pressure trends, and sleep patterns.",
        icon: HeartPulse,
        band: "Wrist Band",
    },
    {
        title: "Motion Detection",
        description: "Thigh band sensors analyze gait, sitting/standing transitions, and verify activity levels.",
        icon: Footprints,
        band: "Thigh Band",
    },
    {
        title: "Fall Risk Analysis",
        description: "Real-time algorithms predict and detect falls, alerting caregivers instantly.",
        icon: ShieldCheck,
        band: "System",
    },
    {
        title: "Moisture Sensing",
        description: "Smart hygiene monitoring to ensure comfort and prevent skin issues.",
        icon: Droplets,
        band: "Thigh Band",
    },
];

export default function Features() {
    return (
        <section className="py-24 bg-secondary-blue relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary-blue/10 via-transparent to-transparent opacity-50" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        Complete <span className="text-primary-blue">Protection</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        Our dual-band system covers every aspect of elderly safety, from vital health metrics to physical movement.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="group p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(0,102,255,0.15)]"
                        >
                            <div className="w-14 h-14 rounded-2xl bg-primary-blue/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                <feature.icon className="w-8 h-8 text-primary-blue group-hover:text-white transition-colors" />
                            </div>
                            <div className="text-xs font-semibold tracking-wider text-accent-teal uppercase mb-2">
                                {feature.band}
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                            <p className="text-gray-400 leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
