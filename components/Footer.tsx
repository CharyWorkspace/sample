import React from 'react';
import { Mail, Github, Twitter, Linkedin, ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black pt-24 pb-12 px-6 md:px-24 border-t border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-12 mb-24 relative z-10">
        <div>
            <h2 className="text-6xl md:text-8xl font-bold tracking-tighter mb-8">
            LET'S WORK <br />
            <span className="text-white/30">TOGETHER</span>
            </h2>
            <button className="group interactive bg-white text-black px-8 py-4 rounded-full font-bold flex items-center gap-3 hover:scale-105 transition-transform">
                <Mail className="w-5 h-5" />
                <span>hello@obsidian.design</span>
            </button>
        </div>

        <div className="flex gap-4">
            {[Github, Twitter, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="interactive w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all hover:scale-110">
                    <Icon className="w-5 h-5" />
                </a>
            ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-white/30 text-sm border-t border-white/10 pt-8 relative z-10">
        <p>&copy; 2024 Obsidian Flow. All Rights Reserved.</p>
        <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>

      {/* Footer Ambient Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-[500px] bg-gradient-to-t from-white/5 to-transparent blur-[100px] pointer-events-none" />
    </footer>
  );
};