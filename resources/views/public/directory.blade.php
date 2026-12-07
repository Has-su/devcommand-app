@component('layouts.public', ['seo' => $seo])
    <section class="max-w-7xl mx-auto px-6 py-10">
        <!-- Title & Subtitle -->
        <div class="mb-8">
            <h1 class="text-3xl font-extrabold text-slate-900 tracking-tight">
                {{ __('public.nav.directory') }}
            </h1>
            <p class="text-sm text-slate-600 mt-1">
                {{ __('public.search.results_count', ['count' => $dmcs->total()]) }}
            </p>
        </div>

        <!-- Filter Bar -->
        <form action="{{ route('public.directory', ['locale' => app()->getLocale()]) }}" method="GET" class="bg-slate-50 border border-slate-200 rounded-xl p-5 mb-10 shadow-xs">
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
                <div>
                    <label class="block text-xs font-semibold text-slate-600 mb-1">Destination</label>
                    <select
                        name="destination"
                        class="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-700 focus:border-[#0B5384] focus:ring-[#0B5384]"
                    >
                        <option value="">All Destinations</option>
                        @foreach($destinations as $dest)
                            <option value="{{ $dest->slug }}" {{ ($filters['destination'] ?? '') === $dest->slug ? 'selected' : '' }}>
                                {{ ucwords(str_replace('-', ' ', $dest->slug)) }} ({{ $dest->level }})
                            </option>
                        @endforeach
                    </select>
                </div>

                <div>
                    <label class="block text-xs font-semibold text-slate-600 mb-1">Service</label>
                    <select
                        name="service"
                        class="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-700 focus:border-[#0B5384] focus:ring-[#0B5384]"
                    >
                        <option value="">All Services</option>
                        @foreach($services as $srv)
                            <option value="{{ $srv->slug }}" {{ ($filters['service'] ?? '') === $srv->slug ? 'selected' : '' }}>
                                {{ ucwords(str_replace('-', ' ', $srv->slug)) }}
                            </option>
                        @endforeach
                    </select>
                </div>

                <div>
                    <label class="block text-xs font-semibold text-slate-600 mb-1">Language</label>
                    <select
                        name="language"
                        class="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-700 focus:border-[#0B5384] focus:ring-[#0B5384]"
                    >
                        <option value="">All Languages</option>
                        @foreach($languages as $lng)
                            <option value="{{ $lng->code }}" {{ ($filters['language'] ?? '') === $lng->code ? 'selected' : '' }}>
                                {{ $lng->name }}
                            </option>
                        @endforeach
                    </select>
                </div>

                <div>
                    <label class="block text-xs font-semibold text-slate-600 mb-1">Keyword</label>
                    <input
                        type="text"
                        name="q"
                        value="{{ $filters['q'] ?? '' }}"
                        placeholder="{{ __('public.search.keyword_placeholder') }}"
                        class="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-700 focus:border-[#0B5384] focus:ring-[#0B5384]"
                    />
                </div>
            </div>

            <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-3 border-t border-slate-200">
                <label class="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                    <input
                        type="checkbox"
                        name="verified_only"
                        value="1"
                        {{ !empty($filters['verified_only']) ? 'checked' : '' }}
                        class="rounded border-slate-300 text-[#0B5384] focus:ring-[#0B5384]"
                    />
                    <span class="font-medium">{{ __('public.search.verified_only') }}</span>
                </label>

                <div class="flex items-center gap-3">
                    @if(collect($filters)->filter()->isNotEmpty())
                        <a
                            href="{{ route('public.directory', ['locale' => app()->getLocale()]) }}"
                            class="text-xs font-medium text-slate-500 hover:text-slate-800"
                        >
                            {{ __('public.search.clear_filters') }}
                        </a>
                    @endif
                    <button
                        type="submit"
                        class="px-5 py-2 bg-[#0B5384] hover:bg-[#09436B] text-white text-xs font-semibold rounded-lg shadow-xs transition cursor-pointer"
                    >
                        Filter Directory
                    </button>
                </div>
            </div>
        </form>

        <!-- DMC Grid -->
        @if($dmcs->isEmpty())
            <div class="bg-white border border-slate-200 rounded-xl p-12 text-center">
                <p class="text-base font-semibold text-slate-800 mb-2">{{ __('public.search.no_results') }}</p>
                <a
                    href="{{ route('public.directory', ['locale' => app()->getLocale()]) }}"
                    class="inline-block mt-2 px-4 py-2 bg-[#0B5384] text-white text-xs font-semibold rounded-lg"
                >
                    {{ __('public.search.clear_filters') }}
                </a>
            </div>
        @else
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                @foreach($dmcs as $dmc)
                    @php
                        $profile = $dmc->dmcProfile;
                        $isVerified = $dmc->verification_status === 'verified';
                    @endphp
                    <div class="bg-white border border-slate-200 rounded-xl p-6 shadow-xs flex flex-col justify-between hover:border-slate-300 transition">
                        <div>
                            <div class="flex items-start justify-between gap-3 mb-3">
                                <div>
                                    <h2 class="text-base font-bold text-slate-900 leading-snug">
                                        <a href="{{ route('public.dmcs.show', ['locale' => app()->getLocale(), 'slug' => $dmc->slug]) }}" class="hover:text-[#0B5384]">
                                            {{ $profile?->display_name ?: $dmc->name }}
                                        </a>
                                    </h2>
                                    <p class="text-xs text-slate-500 mt-0.5">
                                        {{ $profile?->hq_city ?: 'Operating Hub' }}
                                        @if($profile?->hqCountry)
                                            &middot; {{ $profile->hqCountry->name_en }}
                                        @endif
                                    </p>
                                </div>
                                @if($isVerified)
                                    <span class="inline-flex px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-100 text-emerald-800 shrink-0">
                                        Verified
                                    </span>
                                @endif
                            </div>

                            <p class="text-xs text-slate-600 line-clamp-3 leading-relaxed mb-4">
                                {{ $profile?->description ?: 'B2B Destination Management Company providing professional ground handling, tours, and bespoke itineraries.' }}
                            </p>

                            <!-- Services Tags -->
                            @if($dmc->serviceCategories->isNotEmpty())
                                <div class="flex flex-wrap gap-1.5 mb-4">
                                    @foreach($dmc->serviceCategories->take(3) as $srv)
                                        <span class="px-2 py-0.5 rounded bg-slate-100 text-[11px] text-slate-600">
                                            {{ ucwords(str_replace('-', ' ', $srv->slug)) }}
                                        </span>
                                    @endforeach
                                    @if($dmc->serviceCategories->count() > 3)
                                        <span class="px-1.5 py-0.5 text-[11px] text-slate-400">+{{ $dmc->serviceCategories->count() - 3 }}</span>
                                    @endif
                                </div>
                            @endif
                        </div>

                        <div class="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                            <span class="font-medium text-slate-500">
                                {{ $dmc->published_products_count }} {{ str('tour')->plural($dmc->published_products_count) }}
                            </span>
                            <a
                                href="{{ route('public.dmcs.show', ['locale' => app()->getLocale(), 'slug' => $dmc->slug]) }}"
                                class="font-semibold text-[#0B5384] hover:underline"
                            >
                                View Profile &rarr;
                            </a>
                        </div>
                    </div>
                @endforeach
            </div>

            <!-- Pagination -->
            <div class="mt-8">
                {{ $dmcs->links() }}
            </div>
        @endif
    </section>
@endcomponent
