import ResilientImage from './ResilientImage';
import { ArrowRight } from 'lucide-react';

interface HeroSectionProps {
  onBookClick: () => void;
}

const PROOF_METRICS = [
  {
    value: '140+',
    label: 'Validated Clinical Assays',
    detail: 'Chemistry, Hematology & NGS',
  },
  {
    value: '12 hrs',
    label: 'Median Turnaround Time',
    detail: 'Same-day digital physician sign-off',
  },
  {
    value: '99.94%',
    label: 'Analytical Concordance',
    detail: 'CAP external proficiency verified',
  },
  {
    value: '06:30',
    label: 'Daily Opening & Home Draws',
    detail: 'Monday through Saturday across 3 hubs',
  },
];

export default function HeroSection({ onBookClick }: HeroSectionProps) {
  return (
    <section id="top" className="border-b border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        {/* 2-Column Hero Split with Equal Stretched Heights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium tracking-wide text-slate-500">
                CAP Accredited <span aria-hidden="true">·</span> ISO 15189:2022{' '}
                <span aria-hidden="true">·</span> CLIA Reference Laboratory
              </p>

              <h1
                className="mt-4 font-display font-bold tracking-tight text-slate-900 headline-balance leading-[1.08]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.75rem)' }}
              >
                Precision clinical diagnostics, verified in hours.
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Meridian Diagnostics pairs automated clinical chemistry, tandem mass spectrometry,
                and next-generation genomics with neighborhood phlebotomy suites and morning home
                collection.
              </p>
            </div>

            <div className="mt-8 pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                Schedule Lab Visit
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#test-menu"
                className="inline-flex items-center justify-center px-5 py-3 min-h-[44px] text-sm font-medium text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/80 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                Explore Test Directory
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] sm:min-h-[340px] lg:min-h-[420px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <ResilientImage
                src="/src/assets/images/hero_diagnostic_lab_1796709391129.jpg"
                alt="Automated clinical chemistry analyzers inside Meridian Diagnostics sunlit laboratory hall"
                fallbackLabel="Meridian Clinical Chemistry Wing"
                className="w-full h-full lg:h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent p-5 sm:p-6">
                <p className="text-xs font-mono tracking-wide text-slate-200 tabular-nums">
                  CLINICAL CHEMISTRY WING <span aria-hidden="true">·</span> CENTRAL REFERENCE FACILITY
                </p>
                <p className="text-sm text-white font-medium mt-1">
                  Automated cobas and LC-MS/MS analytical tracks with continuous temperature calibration
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Quantitative Proof Strip */}
        <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROOF_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <p className="font-mono text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 tabular-nums">
                {metric.value}
              </p>
              <p className="text-sm font-semibold text-slate-800">{metric.label}</p>
              <p className="text-xs text-slate-500">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
