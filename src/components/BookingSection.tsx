import { FormEvent, useMemo, useState } from 'react';
import { CheckCircle2, Trash2 } from 'lucide-react';
import { COLLECTION_HUBS, DIAGNOSTIC_ASSAYS } from '../data/diagnosticsData';

interface BookingSectionProps {
  selectedAssayIds: string[];
  onRemoveAssay: (id: string) => void;
  onClearAssays: () => void;
}

interface BookingReceipt {
  referenceId: string;
  patientName: string;
  email: string;
  collectionMode: 'clinic' | 'home';
  locationLabel: string;
  date: string;
  timeSlot: string;
  assayNames: string[];
  estimatedTotal: number;
}

export default function BookingSection({
  selectedAssayIds,
  onRemoveAssay,
  onClearAssays,
}: BookingSectionProps) {
  const [collectionMode, setCollectionMode] = useState<'clinic' | 'home'>('clinic');
  const [selectedHubId, setSelectedHubId] = useState(COLLECTION_HUBS[0].id);
  const [homeAddress, setHomeAddress] = useState('');
  const [patientName, setPatientName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('2026-12-09');
  const [timeSlot, setTimeSlot] = useState('07:00 – 09:00 (Fasting Window)');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);

  const selectedAssays = useMemo(
    () => DIAGNOSTIC_ASSAYS.filter((a) => selectedAssayIds.includes(a.id)),
    [selectedAssayIds]
  );

  const estimatedTotal = useMemo(
    () => selectedAssays.reduce((sum, item) => sum + item.priceUsd, 0),
    [selectedAssays]
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (patientName.trim().length < 2) {
      setErrorMsg('Please enter the patient’s full legal name.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setErrorMsg('Please enter a valid email address for digital report delivery.');
      return;
    }
    if (phone.trim().replace(/\D/g, '').length < 7) {
      setErrorMsg('Please enter a valid 7-to-15 digit phone number.');
      return;
    }
    if (!preferredDate) {
      setErrorMsg('Please select a preferred collection date.');
      return;
    }
    if (collectionMode === 'home' && homeAddress.trim().length < 6) {
      setErrorMsg('Please provide your street address for home phlebotomy dispatch.');
      return;
    }

    const chosenHub = COLLECTION_HUBS.find((h) => h.id === selectedHubId) ?? COLLECTION_HUBS[0];
    const randomCode = Math.floor(1000 + Math.random() * 9000);

    setReceipt({
      referenceId: `MRD-2026-${randomCode}`,
      patientName: patientName.trim(),
      email: email.trim(),
      collectionMode,
      locationLabel:
        collectionMode === 'clinic'
          ? `${chosenHub.name} (${chosenHub.address})`
          : `Home Phlebotomy — ${homeAddress.trim()}`,
      date: preferredDate,
      timeSlot,
      assayNames:
        selectedAssays.length > 0
          ? selectedAssays.map((a) => `${a.code} ${a.name}`)
          : ['Physician Requisition / General Draw Intake'],
      estimatedTotal,
    });
  };

  const handleReset = () => {
    setReceipt(null);
    setPatientName('');
    setEmail('');
    setPhone('');
    setHomeAddress('');
    setNotes('');
    setErrorMsg(null);
    onClearAssays();
  };

  return (
    <section id="booking" className="py-16 lg:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left 5 Columns: 3-Step Workflow + Collection Hubs */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-xs font-medium text-slate-500">
                Patient Workflow <span aria-hidden="true">·</span> Draw Hubs &amp; Home Visits
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 headline-balance">
                Schedule an in-clinic draw or morning home phlebotomy.
              </h2>
            </div>

            <ol className="space-y-5 border-t border-slate-200 pt-6">
              <li>
                <p className="text-xs font-mono text-slate-500 tabular-nums">
                  01. Online Scheduling &amp; Fasting Guidance
                </p>
                <p className="mt-1 text-sm text-slate-700 leading-relaxed">
                  Reserve a 10-minute slot at any draw hub or book a home phlebotomist. Fasting
                  instructions are confirmed immediately upon booking.
                </p>
              </li>
              <li>
                <p className="text-xs font-mono text-slate-500 tabular-nums">
                  02. Barcode-Verified Sample Collection
                </p>
                <p className="mt-1 text-sm text-slate-700 leading-relaxed">
                  Specimens are labeled bedside with dual patient identifiers and transported in
                  calibrated 2–8 °C thermal couriers.
                </p>
              </li>
              <li>
                <p className="text-xs font-mono text-slate-500 tabular-nums">
                  03. Pathologist-Reviewed Digital Report
                </p>
                <p className="mt-1 text-sm text-slate-700 leading-relaxed">
                  Encrypted PDF results with age-adjusted reference ranges are delivered to you and
                  your referring physician within hours.
                </p>
              </li>
            </ol>

            <div className="border-t border-slate-200 pt-6">
              <h3 className="font-display text-sm font-semibold text-slate-900">
                Neighborhood Collection Suites
              </h3>
              <div className="mt-4 space-y-4">
                {COLLECTION_HUBS.map((hub) => (
                  <div
                    key={hub.id}
                    className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-1"
                  >
                    <p className="text-sm font-semibold text-slate-900">{hub.name}</p>
                    <p className="text-xs text-slate-600">{hub.address}</p>
                    <p className="text-xs font-mono text-slate-500 tabular-nums">
                      {hub.hours} <span aria-hidden="true">·</span>{' '}
                      {hub.walkInSupport ? 'Walk-ins welcome' : 'Appointment only'}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right 7 Columns: Validated Appointment Form or Confirmation State */}
          <div className="lg:col-span-7">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-8">
              {receipt ? (
                <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 space-y-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-6 h-6 text-teal-700 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-mono font-medium text-teal-800 uppercase tracking-wide">
                        Appointment Confirmed
                      </p>
                      <h3 className="mt-1 font-display text-xl font-bold text-slate-900">
                        Reference {receipt.referenceId}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600">
                        Preparation details and your barcode intake pass have been prepared for{' '}
                        <span className="font-medium text-slate-900">{receipt.email}</span>.
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-200 text-sm">
                    <div>
                      <dt className="text-xs text-slate-500">Patient</dt>
                      <dd className="font-medium text-slate-900 mt-0.5">{receipt.patientName}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Date &amp; Window</dt>
                      <dd className="font-mono text-xs font-medium text-slate-900 tabular-nums mt-1">
                        {receipt.date} · {receipt.timeSlot}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-xs text-slate-500">Collection Location</dt>
                      <dd className="font-medium text-slate-900 mt-0.5">
                        {receipt.locationLabel}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-xs text-slate-500">Requested Assays</dt>
                      <dd className="mt-1 space-y-1">
                        {receipt.assayNames.map((name) => (
                          <p key={name} className="text-xs font-mono text-slate-800">
                            — {name}
                          </p>
                        ))}
                      </dd>
                    </div>
                  </dl>

                  <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs font-mono text-slate-600 tabular-nums">
                      {receipt.estimatedTotal > 0
                        ? `Estimated Total at Check-In: $${receipt.estimatedTotal}`
                        : 'Billed via Physician Requisition / Insurance'}
                    </span>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-4 py-2 min-h-[40px] text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer"
                    >
                      Schedule Another Visit
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-slate-900">
                        Laboratory Visit Request
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Zero prepayment required online. HSA, FSA, and major PPO plans accepted.
                      </p>
                    </div>

                    {/* Segmented Collection Mode Switch */}
                    <div
                      role="group"
                      aria-label="Collection mode"
                      className="inline-flex p-1 bg-slate-200/80 rounded-lg shrink-0 self-start"
                    >
                      <button
                        type="button"
                        onClick={() => setCollectionMode('clinic')}
                        className={`px-3 py-1.5 min-h-[36px] text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                          collectionMode === 'clinic'
                            ? 'bg-white text-slate-900 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        In-Clinic Visit
                      </button>
                      <button
                        type="button"
                        onClick={() => setCollectionMode('home')}
                        className={`px-3 py-1.5 min-h-[36px] text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                          collectionMode === 'home'
                            ? 'bg-white text-slate-900 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        Home Phlebotomy
                      </button>
                    </div>
                  </div>

                  {/* Selected Panels Summary */}
                  <div className="bg-white border border-slate-200 rounded-lg p-4">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-xs font-medium text-slate-700">
                        Selected Diagnostic Panels ({selectedAssays.length})
                      </span>
                      {selectedAssays.length > 0 ? (
                        <span className="text-xs font-mono font-semibold text-slate-900 tabular-nums">
                          Total: ${estimatedTotal}
                        </span>
                      ) : (
                        <a
                          href="#test-menu"
                          className="text-xs font-medium text-blue-700 hover:underline"
                        >
                          Add panels from directory
                        </a>
                      )}
                    </div>

                    {selectedAssays.length === 0 ? (
                      <p className="mt-2 text-xs text-slate-500">
                        No panels selected yet. You can select specific panels above or proceed with
                        a general physician requisition draw.
                      </p>
                    ) : (
                      <ul className="mt-3 divide-y divide-slate-100">
                        {selectedAssays.map((assay) => (
                          <li
                            key={assay.id}
                            className="py-2 flex items-center justify-between gap-3 text-xs"
                          >
                            <span className="text-slate-800 truncate">
                              <span className="font-mono text-slate-500 mr-2">{assay.code}</span>
                              {assay.name}
                            </span>
                            <div className="flex items-center gap-3 shrink-0">
                              <span className="font-mono text-slate-700 tabular-nums">
                                ${assay.priceUsd}
                              </span>
                              <button
                                type="button"
                                onClick={() => onRemoveAssay(assay.id)}
                                aria-label={`Remove ${assay.name}`}
                                className="p-1 text-slate-400 hover:text-rose-600 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* Form Fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="patient-name"
                        className="block text-xs font-medium text-slate-700 mb-1.5"
                      >
                        Patient Full Name *
                      </label>
                      <input
                        id="patient-name"
                        type="text"
                        required
                        value={patientName}
                        onChange={(e) => setPatientName(e.target.value)}
                        placeholder="Maya Lin"
                        className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-700/15"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="patient-email"
                        className="block text-xs font-medium text-slate-700 mb-1.5"
                      >
                        Email for Digital Results *
                      </label>
                      <input
                        id="patient-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="maya.lin@example.com"
                        className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-700/15"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="patient-phone"
                        className="block text-xs font-medium text-slate-700 mb-1.5"
                      >
                        Mobile Phone *
                      </label>
                      <input
                        id="patient-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="(415) 555-0194"
                        className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-700/15"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="visit-date"
                        className="block text-xs font-medium text-slate-700 mb-1.5"
                      >
                        Preferred Date *
                      </label>
                      <input
                        id="visit-date"
                        type="date"
                        required
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full px-3.5 py-2.5 min-h-[44px] text-sm font-mono bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-700/15"
                      />
                    </div>

                    {collectionMode === 'clinic' ? (
                      <div>
                        <label
                          htmlFor="collection-hub"
                          className="block text-xs font-medium text-slate-700 mb-1.5"
                        >
                          Collection Suite
                        </label>
                        <select
                          id="collection-hub"
                          value={selectedHubId}
                          onChange={(e) => setSelectedHubId(e.target.value)}
                          className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-700/15"
                        >
                          {COLLECTION_HUBS.map((hub) => (
                            <option key={hub.id} value={hub.id}>
                              {hub.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    ) : (
                      <div>
                        <label
                          htmlFor="home-address"
                          className="block text-xs font-medium text-slate-700 mb-1.5"
                        >
                          Home / Office Street Address *
                        </label>
                        <input
                          id="home-address"
                          type="text"
                          required
                          value={homeAddress}
                          onChange={(e) => setHomeAddress(e.target.value)}
                          placeholder="742 Evergreen Terrace, Apt 4B"
                          className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-700/15"
                        />
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="time-window"
                        className="block text-xs font-medium text-slate-700 mb-1.5"
                      >
                        Time Window
                      </label>
                      <select
                        id="time-window"
                        value={timeSlot}
                        onChange={(e) => setTimeSlot(e.target.value)}
                        className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-700/15"
                      >
                        <option value="07:00 – 09:00 (Fasting Window)">
                          07:00 – 09:00 (Fasting Window)
                        </option>
                        <option value="09:00 – 12:00 (Mid-Morning)">
                          09:00 – 12:00 (Mid-Morning)
                        </option>
                        <option value="13:00 – 17:00 (Afternoon)">
                          13:00 – 17:00 (Afternoon)
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="clinical-notes"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Referring Physician or Prep Notes (Optional)
                    </label>
                    <textarea
                      id="clinical-notes"
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="E.g. Bringing printed lab requisition from Dr. Patel, difficult veins, etc."
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-700/15"
                    />
                  </div>

                  {errorMsg && (
                    <p
                      role="alert"
                      className="text-xs font-medium text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3.5 py-2.5"
                    >
                      {errorMsg}
                    </p>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <p className="text-xs text-slate-500">
                      HIPAA encrypted intake · Free rescheduling up to 2 hours prior
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center px-6 py-3 min-h-[44px] text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                    >
                      Confirm Appointment
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
