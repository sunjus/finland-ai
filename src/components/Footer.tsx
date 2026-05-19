export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] py-12 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-white/40 text-sm">
        <div className="flex items-center gap-3">
          <span className="font-bold text-base">
            <span className="gradient-text">Finland AI</span>
            <span className="text-white/40 font-normal"> Automation Agency</span>
          </span>
        </div>

        <div className="flex items-center gap-6">
          <a
            href="mailto:hello@yoursite.fi"
            className="hover:text-white transition-colors"
          >
            hello@yoursite.fi
          </a>
          <span>+358 XX XXX XXXX</span>
          <span>Helsinki, Finland</span>
        </div>

        <p>© {new Date().getFullYear()} Finland AI Automation Agency</p>
      </div>
    </footer>
  );
}
