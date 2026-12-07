@component('layouts.public', ['seo' => $seo])
    <section class="max-w-7xl mx-auto px-6 py-10">
        <!-- Breadcrumbs -->
        <nav class="flex items-center gap-2 text-xs text-slate-500 mb-6">
            <a href="{{ route('public.home', ['locale' => app()->getLocale()]) }}" class="hover:underline">Home</a>
            <span>&rsaquo;</span>
            <a href="{{ route('public.destinations', ['locale' => app()->getLocale()]) }}" class="hover:underline">Destinations</a>
            @if($destination->parent)
                <span>&rsaquo;</span>
                <a href="{{ route('public.destinations.show', ['locale' => app()->getLocale(), 'slug' => $destination->parent->slug]) }}" class="hover:underline">
                    {{ ucwords(str_replace('-', ' ', $destination->parent->slug)) }}
                </a>
            @endif
            <span>&rsaquo;</span>
            <span class="text-slate-900 font-semibold">{{ $destinationLabel }}</span>
        </nav>

        <!-- Destination Header -->
        <div class="bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-2xl p-8 lg:p-12 mb-12 shadow-sm">
            <span class="text-xs font-semibold uppercase tracking-wider text-sky-400">
                Destination Guide &middot; {{ ucfirst($destination->level) }}
            </span>
            <h1 class="text-3xl sm:text-4xl font-extrabold tracking-tight mt-2 mb-4">
                {{ $destinationLabel }}
            </h1>
            <p class="text-base text-slate-300 max-w-2xl leading-relaxed mb-6">
                Connect with verified Destination Management Companies operating in {{ $destinationLabel }}. Request group proposals, tailored circuits, and local handling services.
            </p>
            <div class="flex flex-wrap items-center gap-3">
                <a
                    href="{{ route('public.destinations.dmcs', ['locale' => app()->getLocale(), 'slug' => $destination->slug]) }}"
                    class="px-5 py-2.5 bg-[#0B5384] hover:bg-[#09436B] text-white text-sm font-semibold rounded-lg transition"
                >
                    View All {{ $destinationLabel }} DMCs
                </a>
                <a
                    href="{{ auth()->check() ? route('account.organizations.index') : route('register') }}"
                    class="px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white text-sm font-semibold rounded-lg transition"
                >
                    Post an RFQ Request
                </a>
            </div>
        </div>

        <!-- Verified DMCs Section -->
        <div class="mb-14">
            <div class="flex items-center justify-between mb-6">
                <div>
                    <h2 class="text-xl font-bold text-slate-900">Verified DMCs Serving {{ $destinationLabel }}</h2>
                    <p class="text-xs text-slate-500 mt-0.5">Licensed ground handlers with proven local presence</p>
                </div>
                <a href="{{ route('public.destinations.dmcs', ['locale' => app()->getLocale(), 'slug' => $destination->slug]) }}" class="text-sm font-semibold text-[#0B5384] hover:underline">
                    View all &rarr;
                </a>
            </div>

            @if($dmcs->isEmpty())
                <p class="text-sm text-slate-500 bg-slate-50 border border-slate-200 rounded-xl p-8 text-center">
                    No DMCs are currently listed specifically for {{ $destinationLabel }}. Check back soon or post a custom request.
                </p>
            @else
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                    @foreach($dmcs->take(6) as $dmc)
                        @php $profile = $dmc->dmcProfile; @endphp
                        <div class="bg-white border border-slate-200 rounded-xl p-6 shadow-xs flex flex-col justify-between">
                            <div>
                                <h3 class="text-base font-bold text-slate-900">
                                    <a href="{{ route('public.dmcs.show', ['locale' => app()->getLocale(), 'slug' => $dmc->slug]) }}" class="hover:text-[#0B5384]">
                                        {{ $profile?->display_name ?: $dmc->name }}
                                    </a>
                                </h3>
                                <p class="text-xs text-slate-500 mt-0.5">{{ $profile?->hq_city ?: 'Operating Hub' }}</p>
                                <p class="text-xs text-slate-600 line-clamp-3 mt-3">
                                    {{ $profile?->description ?: 'B2B ground operator specializing in group series and tailored travel programs.' }}
                                </p>
                            </div>
                            <div class="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                                <span class="text-xs font-semibold text-emerald-600">Verified Partner</span>
                                <a href="{{ route('public.dmcs.show', ['locale' => app()->getLocale(), 'slug' => $dmc->slug]) }}" class="text-xs font-semibold text-[#0B5384] hover:underline">
                                    Profile &rarr;
                                </a>
                            </div>
                        </div>
                    @endforeach
                </div>
            @endif
        </div>

        <!-- Sample Itineraries & Packages -->
        @if($products->isNotEmpty())
            <div>
                <h2 class="text-xl font-bold text-slate-900 mb-6">Sample Itineraries in {{ $destinationLabel }}</h2>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                    @foreach($products as $product)
                        <div class="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs flex flex-col justify-between">
                            <div>
                                @if($product->media->isNotEmpty())
                                    <img
                                        src="/storage/{{ $product->media->first()->path }}"
                                        alt="{{ $product->title }}"
                                        class="h-44 w-full object-cover"
                                    />
                                @else
                                    <div class="h-44 bg-slate-100 flex items-center justify-center text-xs text-slate-400">
                                        No image available
                                    </div>
                                @endif
                                <div class="p-5">
                                    <span class="text-[11px] font-semibold uppercase tracking-wider text-[#0B5384]">
                                        {{ ucwords(str_replace('-', ' ', $product->category?->slug ?? 'Tour')) }}
                                    </span>
                                    <h3 class="text-sm font-bold text-slate-900 mt-1">
                                        <a href="{{ route('public.products.show', ['locale' => app()->getLocale(), 'slug' => $product->slug]) }}" class="hover:text-[#0B5384]">
                                            {{ $product->title }}
                                        </a>
                                    </h3>
                                    <p class="text-xs text-slate-500 mt-1">{{ $product->duration_text }} &middot; By {{ $product->organization->name }}</p>
                                </div>
                            </div>
                            <div class="px-5 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                                <span class="text-xs font-semibold text-slate-800">
                                    {{ $product->pricing_model === 'on_request' ? 'On request' : ($product->price_currency . ' ' . number_format($product->price_amount_minor / 100, 2)) }}
                                </span>
                                <a
                                    href="{{ route('public.products.show', ['locale' => app()->getLocale(), 'slug' => $product->slug]) }}"
                                    class="text-xs font-semibold text-[#0B5384] hover:underline"
                                >
                                    Details &rarr;
                                </a>
                            </div>
                        </div>
                    @endforeach
                </div>
            </div>
        @endif
    </section>
@endcomponent
