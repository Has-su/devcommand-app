@component('layouts.public', ['seo' => $seo])
    <section class="max-w-7xl mx-auto px-6 py-10">
        <nav class="flex items-center gap-2 text-xs text-slate-500 mb-6">
            <a href="{{ route('public.home', ['locale' => app()->getLocale()]) }}" class="hover:underline">Home</a>
            <span>&rsaquo;</span>
            <a href="{{ route('public.destinations', ['locale' => app()->getLocale()]) }}" class="hover:underline">Destinations</a>
            <span>&rsaquo;</span>
            <a href="{{ route('public.destinations.show', ['locale' => app()->getLocale(), 'slug' => $destination->slug]) }}" class="hover:underline">
                {{ $destinationLabel }}
            </a>
            <span>&rsaquo;</span>
            <span class="text-slate-900 font-semibold">DMCs</span>
        </nav>

        <div class="mb-8">
            <h1 class="text-3xl font-extrabold text-slate-900 tracking-tight">
                Verified DMCs in {{ $destinationLabel }}
            </h1>
            <p class="text-sm text-slate-600 mt-1">
                {{ __('public.search.results_count', ['count' => $dmcs->total()]) }}
            </p>
        </div>

        @if($dmcs->isEmpty())
            <div class="bg-white border border-slate-200 rounded-xl p-12 text-center">
                <p class="text-base font-semibold text-slate-800">No active DMCs are currently listed specifically for {{ $destinationLabel }}.</p>
                <a
                    href="{{ route('public.directory', ['locale' => app()->getLocale()]) }}"
                    class="inline-block mt-4 px-4 py-2 bg-[#0B5384] text-white text-xs font-semibold rounded-lg"
                >
                    Browse Global DMC Directory
                </a>
            </div>
        @else
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                @foreach($dmcs as $dmc)
                    @php $profile = $dmc->dmcProfile; @endphp
                    <div class="bg-white border border-slate-200 rounded-xl p-6 shadow-xs flex flex-col justify-between">
                        <div>
                            <h2 class="text-base font-bold text-slate-900">
                                <a href="{{ route('public.dmcs.show', ['locale' => app()->getLocale(), 'slug' => $dmc->slug]) }}" class="hover:text-[#0B5384]">
                                    {{ $profile?->display_name ?: $dmc->name }}
                                </a>
                            </h2>
                            <p class="text-xs text-slate-500 mt-0.5">{{ $profile?->hq_city ?: 'Operating Hub' }}</p>
                            <p class="text-xs text-slate-600 line-clamp-3 mt-3 leading-relaxed">
                                {{ $profile?->description ?: 'B2B ground handling and destination services.' }}
                            </p>
                        </div>
                        <div class="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                            <span class="text-xs font-semibold text-emerald-600">Verified Partner</span>
                            <a href="{{ route('public.dmcs.show', ['locale' => app()->getLocale(), 'slug' => $dmc->slug]) }}" class="text-xs font-semibold text-[#0B5384] hover:underline">
                                View Profile &rarr;
                            </a>
                        </div>
                    </div>
                @endforeach
            </div>

            <div class="mt-8">
                {{ $dmcs->links() }}
            </div>
        @endif
    </section>
@endcomponent
