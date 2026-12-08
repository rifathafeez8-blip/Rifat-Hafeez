import ResilientImage from './ResilientImage';

interface CapabilitiesBentoProps {
  onFilterCategory: (
    category: 'Preventive Panels' | 'Cardiometabolic' | 'Hormone & Thyroid' | 'Genetics' | 'Microbiology'
  ) => void;
}

export default function CapabilitiesBento({ onFilterCategory }: CapabilitiesBentoProps) {
  return (
    <section id="capabilities" className="py-16 lg:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-slate-500">
            Laboratory Architecture <span aria-hidden="true">·</span> Four Specialized Divisions
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 headline-balance">
            Clinical instrumentation calibrated for rapid diagnostic certainty.
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Every specimen moves directly from barcode-verified intake to specialized analytical
            tracks overseen by board-certified pathologists and clinical chemists.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 01: Spans 2 Columns */}
          <article className="md:col-span-2 bg-white border border-slate-200 rounded-xl overflow-hidden grid grid-cols-1 sm:grid-cols-12">
            <div className="sm:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs font-mono text-slate-500 tabular-nums">
                  01. Hematology &amp; Clinical Chemistry
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-slate-900">
                  High-Throughput Cellular &amp; Metabolic Profiling
                </h3>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  Fluorescence flow cytometry and photometric chemistry quantify complete blood
                  counts, hepatic enzymes, renal filtration markers, and ApoB lipoprotein particles
                  within an 8-hour same-day window.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-slate-500 font-mono tabular-nums">
                  CV &lt; 1.12% <span aria-hidden="true">·</span> Same-Day Release
                </span>
                <button
                  type="button"
                  onClick={() => onFilterCategory('Cardiometabolic')}
                  className="text-sm font-medium text-blue-700 hover:text-blue-800 hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  View Cardiometabolic Assays
                </button>
              </div>
            </div>
            <div className="sm:col-span-5 min-h-[220px] bg-slate-100 border-t sm:border-t-0 sm:border-l border-slate-200">
              <ResilientImage
                src="/src/assets/images/hematology_microscopy_1796709392025.jpg"
                alt="Clinical pathologist reviewing stained hematology slides under Zeiss optical microscope"
                fallbackLabel="Hematology Microscopy Suite"
                className="w-full h-full object-cover"
              />
            </div>
          </article>

          {/* Card 02: 1 Column */}
          <article className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between">
            <div className="h-48 bg-slate-100 border-b border-slate-200">
              <ResilientImage
                src="/src/assets/images/molecular_genomics_pipette_1796709392416.jpg"
                alt="Precision multichannel micropipette preparing 96-well PCR diagnostic plate"
                fallbackLabel="Molecular PCR & NGS Cleanroom"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-xs font-mono text-slate-500 tabular-nums">
                  02. Molecular Genetics &amp; PCR
                </p>
                <h3 className="mt-2 font-display text-lg font-semibold text-slate-900">
                  Targeted Exome &amp; Pathogen Amplification
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Real-time multiplex RT-PCR and short-read sequencing for hereditary risk screening
                  and CYP450 pharmacogenomics.
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <span className="text-xs font-mono text-slate-500 tabular-nums">99.92% PPA</span>
                <button
                  type="button"
                  onClick={() => onFilterCategory('Genetics')}
                  className="text-sm font-medium text-blue-700 hover:text-blue-800 hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  View Genetic Panels
                </button>
              </div>
            </div>
          </article>

          {/* Card 03: 1 Column Typographic Card */}
          <article className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <p className="text-xs font-mono text-slate-500 tabular-nums">
                03. Endocrinology &amp; Mass Spectrometry
              </p>
              <h3 className="mt-2 font-display text-lg font-semibold text-slate-900">
                LC-MS/MS Steroid &amp; Thyroid Quantitation
              </h3>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                Triple-quadrupole mass spectrometry eliminates cross-reactivity interference for
                low-concentration estradiol, free testosterone, morning cortisol, and complete
                thyroid antibody cascades.
              </p>
              <dl className="mt-5 grid grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                <div>
                  <dt className="text-xs text-slate-500">Detection Floor</dt>
                  <dd className="text-sm font-mono font-semibold text-slate-900 tabular-nums mt-0.5">
                    0.5 pg/mL
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">CDC HoSt</dt>
                  <dd className="text-sm font-mono font-semibold text-slate-900 tabular-nums mt-0.5">
                    Certified
                  </dd>
                </div>
              </dl>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => onFilterCategory('Hormone & Thyroid')}
                className="text-sm font-medium text-blue-700 hover:text-blue-800 hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
              >
                View Hormone Panels
              </button>
            </div>
          </article>

          {/* Card 04: Spans 2 Columns */}
          <article className="md:col-span-2 bg-white border border-slate-200 rounded-xl overflow-hidden grid grid-cols-1 sm:grid-cols-12">
            <div className="sm:col-span-5 min-h-[220px] bg-slate-100 border-b sm:border-b-0 sm:border-r border-slate-200">
              <ResilientImage
                src="/src/assets/images/phlebotomy_collection_suite_1796709393179.jpg"
                alt="Calm sunlit outpatient sample collection lounge with oak paneling and frosted glass"
                fallbackLabel="Outpatient Phlebotomy Lounge"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="sm:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs font-mono text-slate-500 tabular-nums">
                  04. Outpatient Suites &amp; Mobile Phlebotomy
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-slate-900">
                  Temperature-Monitored Draw Hubs &amp; Home Visits
                </h3>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  Visit any of our three neighborhood collection lounges from 06:30 AM with zero
                  waiting-room congestion, or dispatch a certified phlebotomist to your home or
                  office in refrigerated specimen carriers.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-slate-500 font-mono tabular-nums">
                  2–8 °C Chain of Custody <span aria-hidden="true">·</span> 10-Min Draw Avg
                </span>
                <button
                  type="button"
                  onClick={() => onFilterCategory('Preventive Panels')}
                  className="text-sm font-medium text-blue-700 hover:text-blue-800 hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  View Preventive Panels
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
