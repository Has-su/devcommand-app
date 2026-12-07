@component('layouts.public', ['seo' => $seo])
    <section class="max-w-7xl mx-auto px-6 py-12">
        <div class="text-center max-w-3xl mx-auto mb-16">
            <p class="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-2">Neutral B2B Infrastructure</p>
            <h1 class="text-4xl font-extrabold text-slate-900 tracking-tight">How DMCS Network Works</h1>
            <p class="text-base text-slate-600 mt-3 leading-relaxed">
                A streamlined workflow connecting travel agencies with verified Destination Management Companies, preserving pricing transparency and competitive privacy.
            </p>
        </div>

        <!-- 2 Sided Columns: For Agencies vs For DMCs -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-10 mb-16">
            <!-- For Travel Agencies -->
            <div class="bg-slate-50 border border-slate-200 rounded-2xl p-8">
                <span class="text-xs font-bold uppercase tracking-wider text-[#0B5384]">For Travel Agencies & Tour Operators</span>
                <h2 class="text-2xl font-extrabold text-slate-900 mt-2 mb-6">Source Ground Partners with Confidence</h2>
                <div class="space-y-6">
                    <div class="flex gap-4">
                        <span class="flex items-center justify-center w-7 h-7 rounded-full bg-[#0B5384] text-white text-xs font-bold shrink-0">1</span>
                        <div>
                            <h3 class="text-sm font-bold text-slate-900">Send One Structured RFQ</h3>
                            <p class="text-xs text-slate-600 mt-1">Specify travel dates, passenger group sizing, room configurations, and transport preferences.</p>
                        </div>
                    </div>
                    <div class="flex gap-4">
                        <span class="flex items-center justify-center w-7 h-7 rounded-full bg-[#0B5384] text-white text-xs font-bold shrink-0">2</span>
                        <div>
                            <h3 class="text-sm font-bold text-slate-900">Receive Direct DMC Quotations</h3>
                            <p class="text-xs text-slate-600 mt-1">Each invited DMC responds independently in its original currency without seeing other bids.</p>
                        </div>
                    </div>
                    <div class="flex gap-4">
                        <span class="flex items-center justify-center w-7 h-7 rounded-full bg-[#0B5384] text-white text-xs font-bold shrink-0">3</span>
                        <div>
                            <h3 class="text-sm font-bold text-slate-900">Compare Side-by-Side</h3>
                            <p class="text-xs text-slate-600 mt-1">Our comparison matrix lays out accommodation, transport, guide rates, and entrance fee inclusions side by side.</p>
                        </div>
                    </div>
                    <div class="flex gap-4">
                        <span class="flex items-center justify-center w-7 h-7 rounded-full bg-[#0B5384] text-white text-xs font-bold shrink-0">4</span>
                        <div>
                            <h3 class="text-sm font-bold text-slate-900">Contract Directly</h3>
                            <p class="text-xs text-slate-600 mt-1">No commission marks on your bookings. Contract directly under verified B2B terms.</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- For DMCs -->
            <div class="bg-slate-50 border border-slate-200 rounded-2xl p-8">
                <span class="text-xs font-bold uppercase tracking-wider text-emerald-700">For Destination Management Companies</span>
                <h2 class="text-2xl font-extrabold text-slate-900 mt-2 mb-6">Win More Qualified International Groups</h2>
                <div class="space-y-6">
                    <div class="flex gap-4">
                        <span class="flex items-center justify-center w-7 h-7 rounded-full bg-emerald-600 text-white text-xs font-bold shrink-0">1</span>
                        <div>
                            <h3 class="text-sm font-bold text-slate-900">Complete Document Verification</h3>
                            <p class="text-xs text-slate-600 mt-1">Upload your official tourism operator license to earn the Verified DMC badge and build immediate trust.</p>
                        </div>
                    </div>
                    <div class="flex gap-4">
                        <span class="flex items-center justify-center w-7 h-7 rounded-full bg-emerald-600 text-white text-xs font-bold shrink-0">2</span>
                        <div>
                            <h3 class="text-sm font-bold text-slate-900">Publish Signature Itineraries</h3>
                            <p class="text-xs text-slate-600 mt-1">Showcase circuits, day tours, and B2B pricing with flexible visibility (public, registered agencies, or on request).</p>
                        </div>
                    </div>
                    <div class="flex gap-4">
                        <span class="flex items-center justify-center w-7 h-7 rounded-full bg-emerald-600 text-white text-xs font-bold shrink-0">3</span>
                        <div>
                            <h3 class="text-sm font-bold text-slate-900">Receive Direct RFQs</h3>
                            <p class="text-xs text-slate-600 mt-1">Get targeted requests from European, North American, and global agencies actively booking your destinations.</p>
                        </div>
                    </div>
                    <div class="flex gap-4">
                        <span class="flex items-center justify-center w-7 h-7 rounded-full bg-emerald-600 text-white text-xs font-bold shrink-0">4</span>
                        <div>
                            <h3 class="text-sm font-bold text-slate-900">Quote in Your Currency</h3>
                            <p class="text-xs text-slate-600 mt-1">Quote in EUR, USD, GBP, MAD or local currency. Maintain revision history and isolated message threads.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
@endcomponent
