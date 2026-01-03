export default function Footer() {
    return (
        <footer className="bg-[#000B1A] border-t border-white/5 py-12">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold text-white">SoterCare</h3>
                        <p className="text-gray-400 text-sm">
                            Empowering elderly independence through advanced monitoring technology.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-4">Product</h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><a href="#" className="hover:text-primary-blue transition-colors">Wrist Band</a></li>
                            <li><a href="#" className="hover:text-primary-blue transition-colors">Thigh Band</a></li>
                            <li><a href="#" className="hover:text-primary-blue transition-colors">App</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-4">Company</h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><a href="#" className="hover:text-primary-blue transition-colors">About Us</a></li>
                            <li><a href="#" className="hover:text-primary-blue transition-colors">Contact</a></li>
                            <li><a href="#" className="hover:text-primary-blue transition-colors">Privacy Policy</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-4">Stay Connected</h4>
                        <div className="flex gap-2">
                            <input
                                type="email"
                                placeholder="Enter email"
                                className="bg-white/5 border border-white/10 rounded px-4 py-2 text-sm text-white focus:outline-none focus:border-primary-blue w-full"
                            />
                            <button className="bg-primary-blue text-white px-4 py-2 rounded text-sm hover:bg-blue-600 transition-colors">
                                Join
                            </button>
                        </div>
                    </div>
                </div>

                <div className="text-center text-xs text-gray-600 pt-8 border-t border-white/5">
                    © {new Date().getFullYear()} SoterCare. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
