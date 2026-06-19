import { Package, Instagram, Twitter, Facebook, Mail } from "lucide-react";
import { Link } from "react-router";

const Footer = () => {
    return (
        <footer className="bg-white border-t border-zinc-200 pt-16 pb-8 px-6 mt-20">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    <div className="space-y-4">
                        <div className="flex items-center space-x-2">
                            <Package className="w-6 h-6 text-primary" />
                            <span className="text-xl font-serif font-bold text-black tracking-tight">Roomify</span>
                        </div>
                        <p className="text-zinc-500 text-sm leading-relaxed max-w-xs">
                            Transforming spaces with the power of AI. Design your dream room instantly and privately.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-sm uppercase tracking-widest text-zinc-900 mb-6">Product</h4>
                        <ul className="space-y-4 text-zinc-500 text-sm">
                            <li><Link to="/dashboard" className="hover:text-primary transition-colors">Room Designer</Link></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Furniture Catalog</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">AI Visualization</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Pricing</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-sm uppercase tracking-widest text-zinc-900 mb-6">Company</h4>
                        <ul className="space-y-4 text-zinc-500 text-sm">
                            <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Success Stories</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-sm uppercase tracking-widest text-zinc-900 mb-6">Connect</h4>
                        <div className="flex space-x-4 mb-6">
                            <a href="#" className="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-600 hover:bg-primary hover:text-white transition-all">
                                <Instagram size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-600 hover:bg-primary hover:text-white transition-all">
                                <Twitter size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-600 hover:bg-primary hover:text-white transition-all">
                                <Facebook size={18} />
                            </a>
                        </div>
                        <div className="flex items-center space-x-2 text-zinc-500 text-sm">
                            <Mail size={16} />
                            <span>hello@roomify.ai</span>
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t border-zinc-100 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-zinc-400 text-xs">
                        &copy; {new Date().getFullYear()} Roomify AI Inc. All rights reserved.
                    </p>
                    <div className="flex space-x-6 text-zinc-400 text-xs uppercase tracking-widest font-bold">
                        <a href="#" className="hover:text-zinc-900">Privacy Policy</a>
                        <a href="#" className="hover:text-zinc-900">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
