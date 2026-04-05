import { Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 py-12 relative z-10">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h5 className="text-xl font-bold text-white mb-2">AL-Rasheed Super Store</h5>
            <p className="text-slate-400 text-sm max-w-sm">
              Gulshan Colony, Chak No. 8 N.B, Bhalwal, District Sargodha.
              Family-run since 1979. Verified by Punjab Food Authority.
            </p>
          </div>
          
          <div className="flex flex-col gap-3 text-sm text-slate-400 text-center md:text-right">
            <div className="flex items-center justify-center md:justify-end gap-2 hover:text-brand-400 transition-colors">
              <Phone size={16} />
              <a href="tel:+923086798260">+92 308 6798260</a>
            </div>
            <div className="flex items-center justify-center md:justify-end gap-2 hover:text-brand-400 transition-colors">
              <Phone size={16} />
              <a href="tel:+923215223196">+92 321 5223196</a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-8 pt-8 text-center text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} AL-Rasheed Super Store. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
