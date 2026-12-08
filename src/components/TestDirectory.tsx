import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Plus, Check, Search, X } from 'lucide-react';
import { DIAGNOSTIC_ASSAYS, DiagnosticAssay } from '../data/diagnosticsData';

export type CategoryFilter =
  | 'All Assays'
  | 'Preventive Panels'
  | 'Cardiometabolic'
  | 'Hormone & Thyroid'
  | 'Genetics'
  | 'Microbiology';

const CATEGORIES: CategoryFilter[] = [
  'All Assays',
  'Preventive Panels',
  'Cardiometabolic',
  'Hormone & Thyroid',
  'Genetics',
  'Microbiology',
];

interface TestDirectoryProps {
  activeCategory: CategoryFilter;
  onCategoryChange: (category: CategoryFilter) => void;
  selectedAssayIds: string[];
  onToggleAssay: (id: string) => void;
  onProceedToBooking: () => void;
}

export default function TestDirectory({
  activeCategory,
  onCategoryChange,
  selectedAssayIds,
  onToggleAssay,
  onProceedToBooking,
}: TestDirectoryProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filteredAssays = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DIAGNOSTIC_ASSAYS.filter((assay: DiagnosticAssay) => {
      const matchesCategory =
        activeCategory === 'All Assays' || assay.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        assay.name.toLowerCase().includes(q) ||
        assay.code.toLowerCase().includes(q) ||
        assay.summary.toLowerCase().includes(q) ||
        assay.includedMarkers.some((marker) => marker.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, searchQuery]);

  const formatTurnaround = (hours: number) => {
    if (hours >= 48) {
      const days = Math.round(hours / 24);
      return `${days} days`;
    }
    return `${hours} hrs`;
  };

  const selectedTotal = useMemo(() => {
    return DIAGNOSTIC_ASSAYS.filter((a) => selectedAssayIds.includes(a.id)).reduce(
      (sum, item) => sum + item.priceUsd,
      0
    );
  }, [selectedAssayIds]);

  return (
    <section id="test-menu" className="py-16 lg:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Search */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-slate-500">
              Diagnostic Directory <span aria-hidden="true">·</span> Transparent Self-Pay &amp; Insurance Pricing
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 headline-balance">
              Browse clinical panels and individual biomarker assays.
            </h2>
          </div>

          <div className="relative w-full lg:w-80 shrink-0">
            <label htmlFor="assay-search" className="sr-only">
              Search assays, codes, or biomarkers
            </label>
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="assay-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search ApoB, BRCA1, Thyroid, MD-104..."
              className="w-full pl-10 pr-9 py-2.5 min-h-[44px] text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-blue-700 focus:ring-2 focus:ring-blue-700/15 transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search query"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex items-center gap-1.5 overflow-x-auto pb-2 border-b border-slate-200">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => onCategoryChange(category)}
                className={`px-3.5 py-2 min-h-[40px] text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                  isActive
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Assay Grid or Empty State */}
        {filteredAssays.length === 0 ? (
          <div className="mt-10 p-10 bg-slate-50 border border-slate-200 rounded-xl text-center">
            <p className="text-base font-medium text-slate-900">
              No diagnostic panels matched &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="text-sm text-slate-600 mt-1">
              Try searching a clinical biomarker (e.g. Ferritin, TSH, ApoB) or reset your filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                onCategoryChange('All Assays');
              }}
              className="mt-4 inline-flex items-center justify-center px-4 py-2 min-h-[40px] text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer"
            >
              Reset Directory Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredAssays.map((assay) => {
              const isSelected = selectedAssayIds.includes(assay.id);
              const isExpanded = expandedId === assay.id;

              return (
                <article
                  key={assay.id}
                  className={`rounded-xl border p-6 flex flex-col justify-between transition-colors ${
                    isSelected
                      ? 'border-blue-700 bg-blue-50/30'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div>
                    {/* Unboxed Metadata Line */}
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                      <span className="font-mono font-medium text-slate-700 tabular-nums">
                        {assay.code}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{assay.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{assay.biomarkerCount} Biomarkers</span>
                    </div>

                    <h3 className="mt-2.5 font-display text-lg font-semibold text-slate-900">
                      {assay.name}
                    </h3>

                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">{assay.summary}</p>

                    {/* Specimen & Fasting Metadata */}
                    <p className="mt-3 text-xs text-slate-500">
                      Specimen: <span className="text-slate-700 font-medium">{assay.specimen}</span>{' '}
                      <span aria-hidden="true">·</span> {assay.fasting}
                    </p>

                    {/* Expandable Details */}
                    <div className="mt-4">
                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? null : assay.id)}
                        aria-expanded={isExpanded}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 hover:text-blue-700 py-1 cursor-pointer"
                      >
                        {isExpanded ? (
                          <>
                            Hide Assay Specifications
                            <ChevronUp className="w-3.5 h-3.5" />
                          </>
                        ) : (
                          <>
                            View Included Biomarkers &amp; Method
                            <ChevronDown className="w-3.5 h-3.5" />
                          </>
                        )}
                      </button>

                      {isExpanded && (
                        <div className="mt-3 pt-3 border-t border-slate-200/80 space-y-2">
                          <p className="text-xs text-slate-500">
                            Analytical Method:{' '}
                            <span className="font-medium text-slate-800">{assay.methodology}</span>
                          </p>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-xs text-slate-700">
                            {assay.includedMarkers.map((marker) => (
                              <li key={marker} className="truncate" title={marker}>
                                — {marker}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Card Footer: Price, Turnaround & Action */}
                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-lg font-semibold text-slate-900 tabular-nums">
                        ${assay.priceUsd}
                      </span>
                      <span className="text-xs font-mono text-slate-500 tabular-nums">
                        Report in {formatTurnaround(assay.turnaroundHours)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleAssay(assay.id)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                        isSelected
                          ? 'bg-blue-700 text-white hover:bg-blue-800'
                          : 'bg-slate-100 text-slate-800 hover:bg-slate-200'
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          Selected
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          Add to Visit
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Active Selection Summary Bar */}
        {selectedAssayIds.length > 0 && (
          <div className="mt-8 p-5 bg-slate-900 text-white rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-0.5">
              <p className="text-sm font-semibold">
                <span className="font-mono tabular-nums">{selectedAssayIds.length}</span>{' '}
                {selectedAssayIds.length === 1 ? 'panel' : 'panels'} selected for your laboratory
                visit
              </p>
              <p className="text-xs text-slate-300 font-mono tabular-nums">
                Estimated Self-Pay Total: ${selectedTotal} <span aria-hidden="true">·</span> HSA/FSA
                Eligible
              </p>
            </div>
            <button
              type="button"
              onClick={onProceedToBooking}
              className="inline-flex items-center justify-center px-5 py-2.5 min-h-[44px] text-sm font-medium bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Continue to Booking Form
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
