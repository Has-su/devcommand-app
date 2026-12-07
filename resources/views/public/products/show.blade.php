@component('layouts.public', [
    'seo' => $seo,
    'schemaType' => 'product',
    'schemaData' => [
        'name' => $product->title,
        'description' => $product->description,
        'price' => $product->price_amount_minor ? ($product->price_amount_minor / 100) : null,
        'currency' => $product->price_currency,
        'dmc_name' => $dmc->name,
    ],
])
    <section class="max-w-7xl mx-auto px-6 py-10">
        <!-- Breadcrumbs -->
        <nav class="flex items-center gap-2 text-xs text-slate-500 mb-6">
            <a href="{{ route('public.home', ['locale' => app()->getLocale()]) }}" class="hover:underline">Home</a>
            <span>&rsaquo;</span>
            <a href="{{ route('public.dmcs.show', ['locale' => app()->getLocale(), 'slug' => $dmc->slug]) }}" class="hover:underline">{{ $dmc->name }}</a>
            <span>&rsaquo;</span>
            <span class="text-slate-900 font-semibold">{{ $product->title }}</span>
        </nav>

        <!-- Product Header -->
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
            <div>
                <span class="text-xs font-semibold uppercase tracking-wider text-[#0B5384]">
                    {{ ucwords(str_replace('-', ' ', $product->category?->slug ?? 'Sample Itinerary')) }}
                </span>
                <h1 class="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-1">
                    {{ $product->title }}
                </h1>
                <p class="text-sm text-slate-500 mt-1.5">
                    Provided by <a href="{{ route('public.dmcs.show', ['locale' => app()->getLocale(), 'slug' => $dmc->slug]) }}" class="font-semibold text-slate-800 hover:text-[#0B5384]">{{ $dmc->name }}</a>
                    @if($dmc->verification_status === 'verified')
                        &middot; <span class="text-emerald-700 font-medium">Verified Partner</span>
                    @endif
                </p>
            </div>

            <!-- Pricing Box -->
            <div class="bg-slate-50 border border-slate-200 rounded-xl p-5 shrink-0 min-w-[280px]">
                <div class="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Commercial Rate</div>
                @if($pricing['visible'])
                    <div class="text-2xl font-bold text-slate-900">{{ $pricing['formatted'] }}</div>
                    <div class="text-[11px] text-slate-500 mt-1">Net B2B price subject to final pax numbers</div>
                @elseif($pricing['requires_auth'])
                    <div class="text-base font-bold text-slate-900">{{ $pricing['label'] }}</div>
                    <a
                        href="{{ route('login') }}"
                        class="mt-2 inline-block px-4 py-2 bg-[#0B5384] hover:bg-[#09436B] text-white text-xs font-semibold rounded-lg transition"
                    >
                        Sign in for B2B Pricing
                    </a>
                @else
                    <div class="text-base font-bold text-slate-900">{{ $pricing['label'] }}</div>
                    <div class="text-xs text-slate-500 mt-1">Tailor-made quotation on request</div>
                @endif
            </div>
        </div>

        <!-- Gallery -->
        @if($product->media->isNotEmpty())
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10 rounded-2xl overflow-hidden">
                @foreach($product->media->take(3) as $idx => $photo)
                    <div class="{{ $idx === 0 && $product->media->count() > 1 ? 'sm:col-span-2' : '' }} h-72 sm:h-96">
                        <img
                            src="/storage/{{ $photo->path }}"
                            alt="{{ $photo->alt_text ?: $product->title }}"
                            class="w-full h-full object-cover rounded-xl"
                        />
                    </div>
                @endforeach
            </div>
        @endif

        <!-- Quick Specs -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 bg-white border border-slate-200 rounded-xl mb-10 text-xs">
            <div>
                <span class="block text-slate-400 font-medium">Duration</span>
                <span class="text-sm font-bold text-slate-900 mt-0.5">{{ $product->duration_text ?: 'Flexible' }}</span>
            </div>
            <div>
                <span class="block text-slate-400 font-medium">Group Size</span>
                <span class="text-sm font-bold text-slate-900 mt-0.5">
                    {{ $product->min_group ?: 1 }} &ndash; {{ $product->max_group ?: 'Unlimited' }} Pax
                </span>
            </div>
            <div>
                <span class="block text-slate-400 font-medium">Languages</span>
                <span class="text-sm font-bold text-slate-900 mt-0.5 uppercase">
                    {{ implode(', ', $product->languages ?: ['EN']) }}
                </span>
            </div>
            <div>
                <span class="block text-slate-400 font-medium">Destinations</span>
                <span class="text-sm font-bold text-slate-900 mt-0.5">
                    {{ $product->destinations->pluck('slug')->map(fn($s) => ucwords(str_replace('-', ' ', $s)))->implode(', ') ?: 'In-destination' }}
                </span>
            </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <!-- Left 2 Cols: Details, Itinerary, Inclusions -->
            <div class="lg:col-span-2 space-y-10">
                <!-- Overview -->
                <div class="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
                    <h2 class="text-lg font-bold text-slate-900 mb-4">Tour Overview</h2>
                    <p class="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                        {{ $product->description }}
                    </p>
                </div>

                <!-- Itinerary Timeline -->
                @if($product->itineraryDays->isNotEmpty())
                    <div class="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
                        <h2 class="text-lg font-bold text-slate-900 mb-6">Detailed Itinerary</h2>
                        <div class="space-y-6">
                            @foreach($product->itineraryDays as $day)
                                <div class="flex gap-4">
                                    <div class="flex flex-col items-center">
                                        <span class="flex items-center justify-center w-8 h-8 rounded-full bg-[#0B5384] text-white text-xs font-bold shrink-0">
                                            {{ $day->day_number }}
                                        </span>
                                        <div class="w-0.5 bg-slate-200 grow mt-2"></div>
                                    </div>
                                    <div class="pb-6">
                                        <h3 class="text-sm font-bold text-slate-900">{{ $day->title }}</h3>
                                        <p class="text-xs text-slate-600 leading-relaxed mt-1 whitespace-pre-line">
                                            {{ $day->description }}
                                        </p>
                                    </div>
                                </div>
                            @endforeach
                        </div>
                    </div>
                @endif

                <!-- Inclusions & Exclusions -->
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div class="bg-emerald-50/50 border border-emerald-200/60 rounded-xl p-6">
                        <h3 class="text-sm font-bold text-emerald-900 mb-3">Included in Program</h3>
                        <p class="text-xs text-emerald-800 leading-relaxed whitespace-pre-line">
                            {{ $product->inclusions ?: "Ground transport & dedicated vehicle\nLicensed national guide\nStandard accommodations" }}
                        </p>
                    </div>

                    <div class="bg-slate-50 border border-slate-200 rounded-xl p-6">
                        <h3 class="text-sm font-bold text-slate-900 mb-3">Excluded</h3>
                        <p class="text-xs text-slate-600 leading-relaxed whitespace-pre-line">
                            {{ $product->exclusions ?: "International flights\nGratuities and personal tips\nTravel medical insurance" }}
                        </p>
                    </div>
                </div>
            </div>

            <!-- Right Col: RFQ Request Box -->
            <div class="space-y-6">
                <div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs sticky top-24">
                    <h3 class="text-base font-bold text-slate-900 mb-2">Request This Itinerary</h3>
                    <p class="text-xs text-slate-600 leading-relaxed mb-6">
                        Send an inquiry to {{ $dmc->name }} to customize this program for your group dates, passenger count, and hotel preferences.
                    </p>

                    @auth
                        <a
                            href="{{ route('organization.agency.inquiries.create', ['organization' => auth()->user()->organizations->first()?->slug ?? 'org']) }}"
                            class="block w-full py-2.5 bg-[#0B5384] hover:bg-[#09436B] text-white text-center text-sm font-semibold rounded-lg shadow-xs transition"
                        >
                            Broadcast RFQ
                        </a>
                    @else
                        <div class="space-y-3">
                            <a
                                href="{{ route('register') }}"
                                class="block w-full py-2.5 bg-[#0B5384] hover:bg-[#09436B] text-white text-center text-sm font-semibold rounded-lg transition"
                            >
                                Register to Request
                            </a>
                            <a
                                href="{{ route('login') }}"
                                class="block w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-center text-xs font-semibold rounded-lg transition"
                            >
                                Sign In
                            </a>
                        </div>
                    @endauth
                </div>
            </div>
        </div>
    </section>
@endcomponent
