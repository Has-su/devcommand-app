@component('layouts.public', ['seo' => $seo])
    <section class="max-w-7xl mx-auto px-6 py-10">
        <div class="mb-10">
            <h1 class="text-3xl font-extrabold text-slate-900 tracking-tight">
                {{ __('public.nav.destinations') }}
            </h1>
            <p class="text-base text-slate-600 mt-2 max-w-2xl">
                Explore destination guides and discover verified Destination Management Companies across continents, countries, and primary travel regions.
            </p>
        </div>

        <!-- Continents -->
        <div class="mb-12">
            <h2 class="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4">Continents</h2>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
                @foreach($continents as $continent)
                    <a
                        href="{{ route('public.destinations.show', ['locale' => app()->getLocale(), 'slug' => $continent->slug]) }}"
                        class="p-5 bg-slate-50 hover:bg-[#EBF4FA] border border-slate-200 rounded-xl transition"
                    >
                        <div class="font-bold text-slate-900 text-base">{{ ucwords(str_replace('-', ' ', $continent->slug)) }}</div>
                        <div class="text-xs text-slate-500 mt-1">Browse ground partners &rarr;</div>
                    </a>
                @endforeach
            </div>
        </div>

        <!-- Countries -->
        <div class="mb-12">
            <h2 class="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4">Countries</h2>
            <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                @foreach($countries as $country)
                    <a
                        href="{{ route('public.destinations.show', ['locale' => app()->getLocale(), 'slug' => $country->slug]) }}"
                        class="p-4 bg-white border border-slate-200 hover:border-[#0B5384] rounded-lg transition"
                    >
                        <div class="font-semibold text-slate-900 text-sm">{{ ucwords(str_replace('-', ' ', $country->slug)) }}</div>
                        <div class="text-xs text-slate-500 mt-0.5">Explore DMCs</div>
                    </a>
                @endforeach
            </div>
        </div>

        <!-- Major Cities -->
        <div>
            <h2 class="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4">Popular Hubs & Cities</h2>
            <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
                @foreach($cities as $city)
                    <a
                        href="{{ route('public.destinations.show', ['locale' => app()->getLocale(), 'slug' => $city->slug]) }}"
                        class="p-3 bg-white border border-slate-200 hover:border-[#0B5384] rounded-lg text-center transition"
                    >
                        <div class="font-medium text-slate-900 text-xs">{{ ucwords(str_replace('-', ' ', $city->slug)) }}</div>
                    </a>
                @endforeach
            </div>
        </div>
    </section>
@endcomponent
