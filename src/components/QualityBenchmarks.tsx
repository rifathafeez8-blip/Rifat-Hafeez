import { QUALITY_BENCHMARKS } from '../data/diagnosticsData';

export default function QualityBenchmarks() {
  return (
    <section id="quality" className="py-16 lg:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 7 Columns: Calibration & Analytical Precision Table */}
          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-slate-500">
              Analytical Governance <span aria-hidden="true">·</span> External Proficiency Testing
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 headline-balance">
              Published precision benchmarks across every diagnostic track.
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed max-w-2xl">
              Every automated line undergoes twice-daily multi-level quality control and quarterly
              College of American Pathologists (CAP) proficiency audits before patient results are
              released.
            </p>

            <div className="mt-8 bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-medium text-slate-500">
                      <th scope="col" className="py-3 px-4 whitespace-nowrap">
                        Track ID
                      </th>
                      <th scope="col" className="py-3 px-4 whitespace-nowrap">
                        Diagnostic Platform
                      </th>
                      <th scope="col" className="py-3 px-4 whitespace-nowrap text-right">
                        Precision (CV)
                      </th>
                      <th scope="col" className="py-3 px-4 whitespace-nowrap text-right">
                        Median TAT
                      </th>
                      <th scope="col" className="py-3 px-4 whitespace-nowrap">
                        Standard
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {QUALITY_BENCHMARKS.map((row) => (
                      <tr key={row.code} className="hover:bg-slate-50/70 transition-colors">
                        <td className="py-3.5 px-4 font-mono text-xs font-medium text-slate-700 tabular-nums whitespace-nowrap">
                          {row.code}
                        </td>
                        <td className="py-3.5 px-4">
                          <p className="font-medium text-slate-900">{row.assayName}</p>
                          <p className="text-xs text-slate-500">{row.methodology}</p>
                        </td>
                        <td className="py-3.5 px-4 font-mono text-xs font-medium text-slate-900 tabular-nums text-right whitespace-nowrap">
                          {row.analyticalCv}
                        </td>
                        <td className="py-3.5 px-4 font-mono text-xs text-slate-700 tabular-nums text-right whitespace-nowrap">
                          {row.medianTat}
                        </td>
                        <td className="py-3.5 px-4 text-xs text-slate-600 whitespace-nowrap">
                          {row.accreditation}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Right 5 Columns: Attributable Clinical Proof & Accreditation Credentials */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
              <p className="text-xs font-medium text-slate-500">
                Clinical Partner Outcomes <span aria-hidden="true">·</span> Primary Care Integration
              </p>
              <blockquote className="mt-4 text-base text-slate-800 leading-relaxed">
                &ldquo;Before partnering with Meridian Diagnostics, our internal medicine clinic waited
                three to five business days for tandem mass-spec hormone and ApoB lipid panels.
                Switching to Meridian cut our median result turnaround from 78 hours to under 12
                hours, allowing our physicians to finalize treatment adjustments during the same-week
                follow-up.&rdquo;
              </blockquote>
              <div className="mt-6 pt-5 border-t border-slate-100">
                <p className="text-sm font-semibold text-slate-900">Dr. Hannah Alverez, MD</p>
                <p className="text-xs text-slate-500 mt-0.5">
                  Chief of Internal Medicine · Northbridge Medical Group
                </p>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7">
              <h3 className="font-display text-base font-semibold text-slate-900">
                Active Regulatory Accreditations
              </h3>
              <dl className="mt-4 divide-y divide-slate-100 text-sm">
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <dt className="text-slate-600">CLIA High-Complexity ID</dt>
                  <dd className="font-mono text-xs font-medium text-slate-900 tabular-nums">
                    04D2198431
                  </dd>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <dt className="text-slate-600">CAP Laboratory Number</dt>
                  <dd className="font-mono text-xs font-medium text-slate-900 tabular-nums">
                    7194022
                  </dd>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <dt className="text-slate-600">ISO Medical Laboratories</dt>
                  <dd className="font-mono text-xs font-medium text-slate-900 tabular-nums">
                    ISO 15189:2022
                  </dd>
                </div>
                <div className="pt-2.5 flex items-center justify-between gap-4">
                  <dt className="text-slate-600">Critical Value Escalation</dt>
                  <dd className="font-mono text-xs font-medium text-slate-900 tabular-nums">
                    &lt; 25 min phone call
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
