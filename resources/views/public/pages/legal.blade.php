@component('layouts.public', ['seo' => $seo])
    <section class="max-w-4xl mx-auto px-6 py-12">
        <header class="mb-8">
            <nav class="flex items-center gap-4 text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4 border-b border-slate-200 pb-3">
                <a
                    href="{{ route('public.legal', ['locale' => app()->getLocale(), 'page' => 'privacy']) }}"
                    class="{{ $page === 'privacy' ? 'text-[#0B5384] border-b-2 border-[#0B5384] pb-3' : 'hover:text-slate-800' }}"
                >
                    Privacy Policy
                </a>
                <a
                    href="{{ route('public.legal', ['locale' => app()->getLocale(), 'page' => 'terms']) }}"
                    class="{{ $page === 'terms' ? 'text-[#0B5384] border-b-2 border-[#0B5384] pb-3' : 'hover:text-slate-800' }}"
                >
                    Terms of Service
                </a>
                <a
                    href="{{ route('public.legal', ['locale' => app()->getLocale(), 'page' => 'cookies']) }}"
                    class="{{ $page === 'cookies' ? 'text-[#0B5384] border-b-2 border-[#0B5384] pb-3' : 'hover:text-slate-800' }}"
                >
                    Cookie Policy
                </a>
            </nav>

            <h1 class="text-3xl font-extrabold text-slate-900 tracking-tight">{{ $pageTitle }}</h1>
            <p class="text-xs text-slate-500 mt-1">Last updated: January 2026</p>
        </header>

        <div class="prose prose-slate max-w-none text-sm sm:text-base text-slate-700 space-y-6 leading-relaxed">
            @if($page === 'privacy')
                <p>
                    DMCS Network operates under a strict privacy-by-design policy for international B2B commerce.
                </p>
                <h2 class="text-lg font-bold text-slate-900">1. Data Minimization & IP Protection</h2>
                <p>
                    We do not store raw IP addresses in application database records. Geolocation data is resolved in memory during request processing and the raw IP is immediately discarded. Telemetry logs retain only aggregated counts, approximate region codes, and browser signatures.
                </p>
                <h2 class="text-lg font-bold text-slate-900">2. Commercial Isolation</h2>
                <p>
                    All RFQ conversations and private supplier notes created by travel agencies are strictly confidential. A DMC can never see competing quotes, distributor notes, or the identities of other DMCs invited to bid on the same traveler requirement.
                </p>
                <h2 class="text-lg font-bold text-slate-900">3. Private Verification Storage</h2>
                <p>
                    Uploaded tourism licenses and business registrations are placed in encrypted private storage partitions and are inaccessible to public web spiders or third parties.
                </p>
            @elseif($page === 'terms')
                <p>
                    These Terms of Service govern usage of the DMCS Network platform by Destination Management Companies and travel agencies.
                </p>
                <h2 class="text-lg font-bold text-slate-900">1. Verification Integrity</h2>
                <p>
                    DMC organizations applying for verified status warrant that all supplied operating licenses, liability policies, and trade registries are authentic, active, and issued by the competent national or regional authority. Misrepresentation results in permanent platform suspension.
                </p>
                <h2 class="text-lg font-bold text-slate-900">2. Quotation Validity</h2>
                <p>
                    Quotations submitted through the portal constitute commercial B2B proposals valid until the specified expiry date. DMCs agree to honor line-item rates under the terms explicitly detailed in their proposal.
                </p>
                <h2 class="text-lg font-bold text-slate-900">3. Independent Contracting</h2>
                <p>
                    DMCS Network provides neutral communication and quotation comparison infrastructure. Travel agencies and DMCs contract directly with one another for final itinerary execution.
                </p>
            @elseif($page === 'cookies')
                <p>
                    Our cookie policy is strictly compliant with the ePrivacy Directive and GDPR requirements.
                </p>
                <h2 class="text-lg font-bold text-slate-900">1. Necessary Cookies</h2>
                <p>
                    Essential cookies are required to authenticate your session, maintain CSRF token security, and preserve your active organization portal. These cookies cannot be deactivated.
                </p>
                <h2 class="text-lg font-bold text-slate-900">2. Optional First-Party Analytics</h2>
                <p>
                    With your consent, we place a randomized first-party visitor identifier (stored for up to 13 months) to measure page views and improve site performance. We never use third-party behavioral advertising cookies.
                </p>
            @endif
        </div>
    </section>
@endcomponent
