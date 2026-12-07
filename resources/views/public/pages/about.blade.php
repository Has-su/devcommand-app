@component('layouts.public', ['seo' => $seo])
    <section class="max-w-4xl mx-auto px-6 py-12">
        <header class="mb-10">
            <p class="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-2">About the Platform</p>
            <h1 class="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                About DMCS Network
            </h1>
        </header>

        <div class="prose prose-slate max-w-none text-slate-700 space-y-6 text-sm sm:text-base leading-relaxed">
            <p>
                <strong>DMCS.Network</strong> is an independent B2B technology platform connecting verified Destination Management Companies (DMCs) with international travel agencies, tour operators, and MICE planners.
            </p>

            <h2 class="text-xl font-bold text-slate-900 pt-4">Our Core Commitments</h2>
            <ul class="space-y-3">
                <li>
                    <strong>Verified Before Listed:</strong> Every DMC must supply valid legal registration and tourism operator licensing. Verification status is evaluated by compliance staff and never sold as an advertising upgrade.
                </li>
                <li>
                    <strong>True Multi-Currency Transparency:</strong> Inbound suppliers quote in the currencies of their ground contracts. Our quotation comparison engine shows suppliers' original currencies and provides timestamped indicative conversions without distorting the underlying contractual offer.
                </li>
                <li>
                    <strong>Strict Commercial Privacy:</strong> Agency private notes, competitor RFQ distributions, and quotation revisions are strictly isolated. No competitor can ever see who else quoted on an inquiry.
                </li>
                <li>
                    <strong>First-Party Privacy & Minimal Telemetry:</strong> We do not store raw IP addresses, run third-party invasive trackers, or monetize buyer search habits.
                </li>
            </ul>

            <div class="mt-10 p-6 bg-slate-50 border border-slate-200 rounded-xl">
                <h3 class="text-sm font-bold text-slate-900 mb-2">Join the Network</h3>
                <p class="text-xs text-slate-600 mb-4">
                    Whether you are an established inbound ground handler or an outbound tour operator planning group series, DMCS Network simplifies procurement.
                </p>
                <a
                    href="{{ route('register') }}"
                    class="inline-block px-5 py-2.5 bg-[#0B5384] hover:bg-[#09436B] text-white text-xs font-semibold rounded-lg transition"
                >
                    Create Free Account &rarr;
                </a>
            </div>
        </div>
    </section>
@endcomponent
