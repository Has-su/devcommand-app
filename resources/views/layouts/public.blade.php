<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <x-seo-head :seo="$seo ?? []" />
        <x-json-ld :type="$schemaType ?? 'website'" :data="$schemaData ?? []" />

        <!-- Fonts -->
        <link rel="preconnect" href="https://fonts.bunny.net">
        <link href="https://fonts.bunny.net/css?family=figtree:400,500,600,700,800&display=swap" rel="stylesheet" />

        @vite(['resources/css/app.css'])
    </head>
    <body class="bg-white text-slate-900 font-sans antialiased flex flex-col min-h-screen selection:bg-[#0B5384] selection:text-white">
        <!-- Top Navigation -->
        <header class="bg-white border-b border-slate-200 sticky top-0 z-40">
            <div class="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                <div class="flex items-center gap-8">
                    <a href="{{ route('public.home', ['locale' => app()->getLocale()]) }}" class="text-lg font-bold tracking-tight text-slate-900">
                        DMCS<span class="text-[#0B5384]">.</span>Network
                    </a>

                    <nav class="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600">
                        <a href="{{ route('public.destinations', ['locale' => app()->getLocale()]) }}" class="hover:text-[#0B5384] transition {{ request()->routeIs('public.destinations*') ? 'text-[#0B5384] font-semibold' : '' }}">
                            {{ __('public.nav.destinations') }}
                        </a>
                        <a href="{{ route('public.directory', ['locale' => app()->getLocale()]) }}" class="hover:text-[#0B5384] transition {{ request()->routeIs('public.directory') ? 'text-[#0B5384] font-semibold' : '' }}">
                            {{ __('public.nav.directory') }}
                        </a>
                        <a href="{{ route('public.articles', ['locale' => app()->getLocale()]) }}" class="hover:text-[#0B5384] transition {{ request()->routeIs('public.articles*') ? 'text-[#0B5384] font-semibold' : '' }}">
                            {{ __('public.nav.articles') }}
                        </a>
                        <a href="{{ route('public.how-it-works', ['locale' => app()->getLocale()]) }}" class="hover:text-[#0B5384] transition {{ request()->routeIs('public.how-it-works') ? 'text-[#0B5384] font-semibold' : '' }}">
                            {{ __('public.nav.how_it_works') }}
                        </a>
                    </nav>
                </div>

                <div class="flex items-center gap-4 text-sm font-medium">
                    <!-- Locale Switcher -->
                    @php
                        $currentRouteName = request()->route()?->getName() ?: 'public.home';
                        $routeParameters = request()->route()?->parameters() ?: [];
                    @endphp
                    <div class="flex items-center text-xs font-semibold uppercase tracking-wider text-slate-400 bg-slate-50 border border-slate-200 rounded-lg p-1">
                        @foreach(['en', 'fr', 'es'] as $lang)
                            <a
                                href="{{ route($currentRouteName, array_merge($routeParameters, ['locale' => $lang])) }}"
                                class="px-2 py-1 rounded {{ app()->getLocale() === $lang ? 'bg-white text-[#0B5384] shadow-xs' : 'text-slate-500 hover:text-slate-900' }}"
                            >
                                {{ $lang }}
                            </a>
                        @endforeach
                    </div>

                    @auth
                        @if(auth()->user()->platform_role)
                            <a href="/admin" class="hidden sm:inline-block text-slate-600 hover:text-[#0B5384] transition">
                                {{ __('public.nav.console') }}
                            </a>
                        @endif
                        <a href="{{ route('dashboard') }}" class="hidden sm:inline-block text-slate-700 hover:text-[#0B5384] font-semibold transition">
                            {{ __('public.nav.account_hub') }}
                        </a>
                        <a href="{{ route('account.organizations.index') }}" class="px-4 py-2 bg-[#0B5384] hover:bg-[#09436B] text-white font-semibold rounded-lg shadow-xs transition">
                            {{ __('public.nav.open_portals') }}
                        </a>
                    @else
                        <a href="{{ route('login') }}" class="text-slate-700 hover:text-[#0B5384] font-semibold transition">
                            {{ __('public.nav.sign_in') }}
                        </a>
                        <a href="{{ route('register') }}" class="px-4 py-2 bg-[#0B5384] hover:bg-[#09436B] text-white font-semibold rounded-lg shadow-xs transition">
                            {{ __('public.nav.join_dmc') }}
                        </a>
                    @endauth
                </div>
            </div>
        </header>

        <!-- Flash messages -->
        @if(session('success'))
            <div class="bg-emerald-50 border-b border-emerald-200 py-2.5 px-6 text-center text-sm font-medium text-emerald-800">
                {{ session('success') }}
            </div>
        @endif
        @if(session('error'))
            <div class="bg-rose-50 border-b border-rose-200 py-2.5 px-6 text-center text-sm font-medium text-rose-800">
                {{ session('error') }}
            </div>
        @endif

        <!-- Main Content -->
        <main class="flex-1 bg-white">
            {{ $slot }}
        </main>

        <!-- Footer -->
        <footer class="bg-white border-t border-slate-200">
            <div class="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-slate-500">
                <div class="flex items-center gap-3">
                    <span class="font-bold text-slate-900 text-sm">DMCS<span class="text-[#0B5384]">.</span>Network</span>
                    <span>&copy; {{ date('Y') }} DMCS Network. {{ __('public.tagline') }}.</span>
                </div>
                <div class="flex flex-wrap items-center gap-4">
                    <a href="{{ route('public.about', ['locale' => app()->getLocale()]) }}" class="hover:text-slate-800 transition">{{ __('public.footer.about') }}</a>
                    <span>&middot;</span>
                    <a href="{{ route('public.contact', ['locale' => app()->getLocale()]) }}" class="hover:text-slate-800 transition">{{ __('public.footer.contact') }}</a>
                    <span>&middot;</span>
                    <a href="{{ route('public.legal', ['locale' => app()->getLocale(), 'page' => 'privacy']) }}" class="hover:text-slate-800 transition">{{ __('public.footer.privacy') }}</a>
                    <span>&middot;</span>
                    <a href="{{ route('public.legal', ['locale' => app()->getLocale(), 'page' => 'terms']) }}" class="hover:text-slate-800 transition">{{ __('public.footer.terms') }}</a>
                    <span>&middot;</span>
                    <a href="{{ route('public.legal', ['locale' => app()->getLocale(), 'page' => 'cookies']) }}" class="hover:text-slate-800 transition">{{ __('public.footer.cookies') }}</a>
                </div>
            </div>
        </footer>

        <x-consent-banner />
    </body>
</html>
