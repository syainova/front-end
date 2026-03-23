import { useState, useEffect } from "react";
import { Mail } from "lucide-react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useForm, ValidationError } from "@formspree/react";
import { Button } from "@/components/ui/button";

const DASHBOARD_URL = "https://app.syainova.com";

const Footer = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [state, handleSubmit] = useForm("mbdzwjyb");
  const [activeHash, setActiveHash] = useState("");

  const navLinks = [
    { label: "Home", href: "/#home" },
    { label: "Features", href: "/#features" },
    { label: "Innovation Engine", href: "/#innovation-engine" },
    { label: "Pricing", href: "/#pricing" },
    { label: "Contact Us", href: "/#contact" },
    { label: "Our Story", href: "/#about" },
  ];

  useEffect(() => {
    if (location.pathname !== "/") {
      setActiveHash("");
      return;
    }

    const sections = navLinks.map(item => item.href.split("#")[1]);
    const observerOptions = {
      root: null,
      rootMargin: "-40% 0px -40% 0px",
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveHash(`#${entry.target.id}`);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [location.pathname]);

  const handleLinkClick = (href: string) => {
    if (href.startsWith("/#")) {
      const hash = href.split("#")[1];
      if (location.pathname === "/") {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: "smooth" });
        window.history.pushState(null, "", `#${hash}`);
      } else {
        navigate(href);
      }
    } else {
      navigate(href);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-secondary text-secondary-foreground border-t-4 border-foreground/10">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center mb-6 inline-block">
              <img src="/logo.png" alt="Syainova Logo" className="h-20 w-auto object-contain drop-shadow-sm" />
            </Link>
            <p className="text-secondary-foreground/70 text-lg font-medium max-w-xs mb-8 leading-relaxed">
              AI-powered innovation platform transforming ideas into structured startup blueprints.
            </p>
            <div className="flex items-center gap-3 text-sm font-bold text-primary-bright">
              <div className="w-8 h-8 rounded-lg bg-primary/10 border-2 border-primary/20 flex items-center justify-center">
                <Mail size={16} />
              </div>
              <a href="mailto:contact@syainova.com" className="hover:underline transition-all">contact@syainova.com</a>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-black mb-6 text-primary uppercase tracking-widest text-sm">Navigation</h4>
            <ul className="space-y-4 text-base font-bold text-secondary-foreground/70">
              {navLinks.slice(0, 4).map((l) => (
                <li key={l.label}>
                  <button
                    onClick={() => handleLinkClick(l.href)}
                    className={`transition-all transform hover:translate-x-1 inline-block ${activeHash === l.href.substring(1) ? "text-primary-bright scale-105" : "hover:text-primary-bright"
                      }`}
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-black mb-6 text-primary uppercase tracking-widest text-sm">Platform</h4>
            <ul className="space-y-4 text-base font-bold text-secondary-foreground/70">
              {navLinks.slice(4).map((l) => (
                <li key={l.label}>
                  <button
                    onClick={() => handleLinkClick(l.href)}
                    className={`transition-all inline-block hover:translate-x-1 transform transition-transform ${activeHash === l.href.substring(1) ? "text-primary-bright scale-105" : "hover:text-primary-bright"
                      }`}
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-black mb-6 text-primary uppercase tracking-widest text-sm">Newsletter</h4>
            <p className="text-sm font-medium text-secondary-foreground/60 mb-6">Join 2,000+ innovators getting weekly startup insights.</p>
            {state.succeeded ? (
              <div className="bg-primary/20 border-2 border-primary/40 rounded-xl p-4 text-center animate-in fade-in zoom-in duration-300">
                <p className="text-primary-bright font-black uppercase text-xs tracking-widest leading-relaxed">
                  Thanks for joining our<br />innovation lab!
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <input
                  id="email"
                  type="email"
                  name="email"
                  required
                  placeholder="founder@syainova.com"
                  className="w-full px-4 py-3 rounded-xl bg-card/20 border-2 border-foreground/20 text-sm font-bold text-white placeholder:text-white/20 focus:outline-none focus:border-primary transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,0.1)]"
                />
                <ValidationError prefix="Email" field="email" errors={state.errors} className="text-primary-bright text-[10px] font-black uppercase tracking-tighter" />
                <Button
                  type="submit"
                  disabled={state.submitting}
                  className="w-full font-black uppercase tracking-widest shadow-[4px_4px_0px_0px_rgba(0,0,0,0.3)] disabled:opacity-50"
                >
                  {state.submitting ? "Joining..." : "Subscribe"}
                </Button>
              </form>
            )}
          </div>
        </div>

        <div className="border-t-2 border-foreground/10 mt-16 pt-8 flex flex-col lg:flex-row justify-between items-center gap-6">
          <p className="text-xs font-bold uppercase tracking-widest text-secondary-foreground/40 text-center lg:text-left">
            © 2026 Syainova Innovation Lab. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <a href="https://x.com/Syainova1" target="_blank" rel="noopener noreferrer" className="text-secondary-foreground/40 hover:text-white transition-colors p-2" aria-label="Follow Syainova on X (Twitter)">
              <span className="sr-only">Twitter</span>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.005 4.15H5.059z" /></svg>
            </a>
            <a href="https://www.facebook.com/Syainova1/" target="_blank" rel="noopener noreferrer" className="text-secondary-foreground/40 hover:text-white transition-colors p-2" aria-label="Visit Syainova Facebook Page">
              <span className="sr-only">Facebook</span>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.593 1.323-1.325V1.325C24 .593 23.407 0 22.675 0z" /></svg>
            </a>
            <a href="https://www.pinterest.com/Syainova/" target="_blank" rel="noopener noreferrer" className="text-secondary-foreground/40 hover:text-white transition-colors p-2" aria-label="View Syainova on Pinterest">
              <span className="sr-only">Pinterest</span>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.951-7.252 4.182 0 7.436 2.981 7.436 6.953 0 4.156-2.618 7.502-6.255 7.502-1.22 0-2.368-.636-2.76-1.385s-.6 2.271-.72 2.741c-.26 1.018-.962 2.296-1.432 3.076 1.343.413 2.783.636 4.269.636 6.621 0 11.988-5.367 11.988-11.987C24.017 5.367 18.638 0 12.017 0z" /></svg>
            </a>
            <a href="https://www.linkedin.com/company/syainova" target="_blank" rel="noopener noreferrer" className="text-secondary-foreground/40 hover:text-white transition-colors p-2" aria-label="Visit Syainova on LinkedIn">
              <span className="sr-only">LinkedIn</span>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
            </a>
            <a href="https://www.youtube.com/@Syainova" target="_blank" rel="noopener noreferrer" className="text-secondary-foreground/40 hover:text-white transition-colors p-2" aria-label="Official Syainova YouTube Channel">
              <span className="sr-only">YouTube</span>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /></svg>
            </a>
          </div>

          <div className="flex flex-wrap gap-8 text-xs font-bold uppercase tracking-widest text-secondary-foreground/40 mt-4 lg:mt-0 justify-center">
            <Link to="/privacy" className="hover:text-white cursor-pointer transition-colors p-2" aria-label="Syainova Privacy Policy">Privacy</Link>
            <Link to="/terms" className="hover:text-white cursor-pointer transition-colors p-2" aria-label="Syainova Terms of Service">Terms</Link>
            <a href="/sitemap.xml" target="_blank" className="hover:text-white cursor-pointer transition-colors p-2" aria-label="View Website Sitemap">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;