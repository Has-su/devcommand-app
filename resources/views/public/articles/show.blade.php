@component('layouts.public', ['seo' => $seo])
    <article class="max-w-4xl mx-auto px-6 py-10">
        <!-- Breadcrumbs -->
        <nav class="flex items-center gap-2 text-xs text-slate-500 mb-6">
            <a href="{{ route('public.home', ['locale' => app()->getLocale()]) }}" class="hover:underline">Home</a>
            <span>&rsaquo;</span>
            <a href="{{ route('public.articles', ['locale' => app()->getLocale()]) }}" class="hover:underline">{{ __('public.nav.articles') }}</a>
            <span>&rsaquo;</span>
            <span class="text-slate-900 font-semibold">{{ $translation?->title }}</span>
        </nav>

        <header class="mb-8">
            <div class="flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700">{{ $article->category }}</span>
                <span>&middot;</span>
                <span>{{ $article->reading_minutes }} min read</span>
                <span>&middot;</span>
                <span>{{ $article->published_at?->format('F j, Y') }}</span>
            </div>
            <h1 class="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                {{ $translation?->title }}
            </h1>
            @if($translation?->summary)
                <p class="text-base text-slate-600 mt-4 leading-relaxed font-medium">
                    {{ $translation->summary }}
                </p>
            @endif
        </header>

        <div class="prose prose-slate max-w-none text-sm sm:text-base leading-relaxed text-slate-800 space-y-4">
            {!! $translation?->body !!}
        </div>

        <div class="mt-12 pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <a
                href="{{ route('public.articles', ['locale' => app()->getLocale()]) }}"
                class="text-xs font-semibold text-slate-600 hover:text-slate-900"
            >
                &larr; Back to all articles
            </a>

            <div class="flex items-center gap-3">
                <a
                    href="{{ route('public.directory', ['locale' => app()->getLocale()]) }}"
                    class="px-4 py-2 bg-[#0B5384] hover:bg-[#09436B] text-white text-xs font-semibold rounded-lg transition"
                >
                    Browse Verified DMCs
                </a>
            </div>
        </div>
    </article>
@endcomponent
