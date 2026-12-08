export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-800">
          <div className="md:col-span-5 space-y-3">
            <p className="font-display text-lg font-bold tracking-tight text-white">
              Meridian Diagnostics
            </p>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Independent clinical pathology, molecular genetics, and preventive biomarker reference
              laboratory serving patients and physicians since 2016.
            </p>
            <p className="text-xs font-mono text-slate-400 tabular-nums pt-1">
              CLIA ID #04D2198431 <span aria-hidden="true">·</span> CAP #7194022{' '}
              <span aria-hidden="true">·</span> ISO 15189:2022
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <p className="font-semibold text-white">Laboratory Sections</p>
            <ul className="space-y-2 text-slate-400">
              <li>
                <a href="#capabilities" className="hover:text-white transition-colors">
                  Core Capabilities
                </a>
              </li>
              <li>
                <a href="#test-menu" className="hover:text-white transition-colors">
                  Diagnostic Test Directory
                </a>
              </li>
              <li>
                <a href="#quality" className="hover:text-white transition-colors">
                  Quality Benchmarks
                </a>
              </li>
              <li>
                <a href="#booking" className="hover:text-white transition-colors">
                  Schedule Collection
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-sm">
            <p className="font-semibold text-white">Central Reference Facility</p>
            <p className="text-slate-400">420 Cedar Avenue, Suite 100</p>
            <p className="text-slate-400 font-mono text-xs tabular-nums">
              Mon–Sat · 06:30 – 19:00
            </p>
            <p className="text-slate-400 font-mono text-xs tabular-nums pt-1">
              Physician Desk: (415) 555-0148 <span aria-hidden="true">·</span>{' '}
              intake@meridiandiagnostics.example
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; 2026 Meridian Diagnostics Laboratory LLC. All rights reserved.</p>
          <p>HIPAA Notice of Privacy Practices · Patient Bill of Rights</p>
        </div>
      </div>
    </footer>
  );
}
