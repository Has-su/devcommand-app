@component('layouts.public', ['seo' => $seo])
    <section class="max-w-7xl mx-auto px-6 py-10">
        <div class="mb-10">
            <h1 class="text-3xl font-extrabold text-slate-900 tracking-tight">
                {{ __('public.nav.articles') }}
            </h1>
            <p class="text-base text-slate-600 mt-2 max-w-2xl">
                B2B destination intelligence, procurement checklists, and multi-currency contracting guides for group travel planners.
            </p>
        </div>

        @if($articles->isEmpty())
            <div class="bg-white border border-slate-200 rounded-xl p-12 text-center text-sm text-slate-500">
                No articles published yet. Check back soon for industry insights.
            </div>
        @else
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                @foreach($articles as $article)
                    @php $translation = $article->translationFor($locale); @endphp
                    <div class="bg-white border border-slate-200 rounded-xl p-6 shadow-xs flex flex-col justify-between hover:border-slate-300 transition">
                        <div>
                            <div class="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
                                <span>{{ $article->category }}</span>
                                <span>&middot;</span>
                                <span>{{ $article->reading_minutes }} min read</span>
                            </div>
                            <h2 class="text-base font-bold text-slate-900 leading-snug">
                                <a href="{{ route('public.articles.show', ['locale' => app()->getLocale(), 'slug' => $article->slug]) }}" class="hover:text-[#0B5384]">
                                    {{ $translation?->title ?: $article->slug }}
                                </a>
                            </h2>
                            <p class="text-xs text-slate-600 line-clamp-3 leading-relaxed mt-2">
                                {{ $translation?->summary }}
                            </p>
                        </div>
                        <div class="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                            <span class="text-slate-400">{{ $article->published_at?->format('M j, Y') }}</span>
                            <a
                                href="{{ route('public.articles.show', ['locale' => app()->getLocale(), 'slug' => $article->slug]) }}"
                                class="font-semibold text-[#0B5384] hover:underline"
                            >
                                Read article &rarr;
                            </a>
                        </div>
                    </div>
                @endforeach
            </div>

            <div class="mt-8">
                {{ $articles->links() }}
            </div>
        @endif
    </section>
@endcomponent
