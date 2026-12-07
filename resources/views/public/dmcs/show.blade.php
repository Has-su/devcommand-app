@component('layouts.public', [
    'seo' => $seo,
    'schemaType' => 'organization',
    'schemaData' => [
        'name' => $profile?->display_name ?: $dmc->name,
        'description' => $profile?->description,
        'url' => route('public.dmcs.show', ['locale' => app()->getLocale(), 'slug' => $dmc->slug]),
        'logo' => $profile?->logo_path ? asset("storage/{$profile->logo_path}") : null,
    ],
])
    <section class="max-w-7xl mx-auto px-6 py-10">
        <!-- Breadcrumbs -->
        <nav class="flex items-center gap-2 text-xs text-slate-500 mb-6">
            <a href="{{ route('public.home', ['locale' => app()->getLocale()]) }}" class="hover:underline">Home</a>
            <span>&rsaquo;</span>
            <a href="{{ route('public.directory', ['locale' => app()->getLocale()]) }}" class="hover:underline">{{ __('public.nav.directory') }}</a>
            <span>&rsaquo;</span>
            <span class="text-slate-900 font-semibold">{{ $profile?->display_name ?: $dmc->name }}</span>
        </nav>

        <!-- Cover & Profile Header Card -->
        <div class="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs mb-10">
            @if($profile?->cover_path)
                <div class="h-48 sm:h-64 w-full relative">
                    <img
                        src="/storage/{{ $profile->cover_path }}"
                        alt="{{ $profile->display_name ?: $dmc->name }}"
                        class="w-full h-full object-cover"
                    />
                </div>
            @else
                <div class="h-32 bg-gradient-to-r from-slate-900 via-slate-800 to-[#0B5384]"></div>
            @endif

            <div class="p-6 sm:p-8">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-slate-100">
                    <div class="flex items-start gap-4">
                        @if($profile?->logo_path)
                            <img
                                src="/storage/{{ $profile->logo_path }}"
                                alt="{{ $profile->display_name ?: $dmc->name }} logo"
                                class="h-16 w-16 rounded-xl object-contain border border-slate-200 bg-slate-50 p-1 shrink-0 -mt-10 sm:-mt-12 shadow-sm"
                            />
                        @endif
                        <div>
                            <div class="flex items-center gap-3 flex-wrap">
                                <h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900">
                                    {{ $profile?->display_name ?: $dmc->name }}
                                </h1>
                                @if($dmc->verification_status === 'verified')
                                    <span class="inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">
                                        {{ __('public.badges.verified') }}
                                    </span>
                                @else
                                    <span class="inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
                                        {{ __('public.badges.unverified') }}
                                    </span>
                                @endif
                            </div>
                            <p class="text-sm text-slate-500 mt-1">
                                {{ $profile?->hq_city ?: 'Operating Hub' }}
                                @if($profile?->hqCountry)
                                    &middot; {{ $profile->hqCountry->name_en }}
                                @endif
                                @if($profile?->establishment_year)
                                    &middot; Est. {{ $profile->establishment_year }}
                                @endif
                            </p>
                        </div>
                    </div>

                    <div class="flex items-center gap-3">
                        <a
                            href="{{ auth()->check() ? route('account.organizations.index') : route('register') }}"
                            class="px-5 py-2.5 bg-[#0B5384] hover:bg-[#09436B] text-white text-sm font-semibold rounded-lg shadow-xs transition"
                        >
                            Request Proposal
                        </a>
                    </div>
                </div>

                <!-- Operating Attributes Grid -->
                <div class="grid grid-cols-1 md:grid-cols-4 gap-6 pt-6">
                    <div>
                        <span class="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Hub & Headquarters</span>
                        <span class="text-sm font-medium text-slate-800">{{ $profile?->hq_city ?: 'Local office' }}, {{ $profile?->hqCountry?->name_en ?: 'Global' }}</span>
                    </div>
                    <div>
                        <span class="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Destinations Served</span>
                        <div class="text-sm font-medium text-slate-800">
                            {{ $dmc->destinations->pluck('slug')->map(fn($s) => ucwords(str_replace('-', ' ', $s)))->take(3)->implode(', ') ?: 'National coverage' }}
                            @if($dmc->destinations->count() > 3)
                                <span class="text-xs text-slate-400">+{{ $dmc->destinations->count() - 3 }}</span>
                            @endif
                        </div>
                    </div>
                    <div>
                        <span class="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Spoken Languages</span>
                        <span class="text-sm font-medium text-slate-800">
                            {{ $dmc->languages->pluck('name')->implode(', ') ?: 'English, Multilingual' }}
                        </span>
                    </div>
                    <div>
                        <span class="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Published Programs</span>
                        <span class="text-sm font-bold text-slate-900">{{ $products->count() }} itineraries</span>
                    </div>
                </div>
            </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <!-- Left 2 Cols: Description & Published Products -->
            <div class="lg:col-span-2 space-y-10">
                <!-- Overview -->
                <div class="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
                    <h2 class="text-lg font-bold text-slate-900 mb-4">Company Overview</h2>
                    <div class="text-sm text-slate-700 leading-relaxed space-y-3 whitespace-pre-line">
                        {{ $profile?->description ?: 'B2B ground handling specialist catering to international travel agencies, tour operators, and group organizers.' }}
                    </div>

                    @if($profile?->b2b_conditions)
                        <div class="mt-8 pt-6 border-t border-slate-100">
                            <h3 class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">B2B Terms & Booking Conditions</h3>
                            <p class="text-xs text-slate-600 leading-relaxed whitespace-pre-line">
                                {{ $profile->b2b_conditions }}
                            </p>
                        </div>
                    @endif
                </div>

                <!-- Products -->
                <div>
                    <h2 class="text-xl font-bold text-slate-900 mb-6">Published Tours & Itineraries ({{ $products->count() }})</h2>
                    @if($products->isEmpty())
                        <div class="bg-white border border-slate-200 rounded-xl p-8 text-center text-sm text-slate-500">
                            No published sample packages currently listed. Request a custom itinerary directly.
                        </div>
                    @else
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                            @foreach($products as $product)
                                <div class="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs flex flex-col justify-between hover:border-slate-300 transition">
                                    <div>
                                        @if($product->media->isNotEmpty())
                                            <img
                                                src="/storage/{{ $product->media->first()->path }}"
                                                alt="{{ $product->title }}"
                                                class="h-40 w-full object-cover"
                                            />
                                        @else
                                            <div class="h-40 bg-slate-100 flex items-center justify-center text-xs text-slate-400">
                                                No image available
                                            </div>
                                        @endif
                                        <div class="p-5">
                                            <span class="text-[11px] font-semibold uppercase tracking-wider text-[#0B5384]">
                                                {{ ucwords(str_replace('-', ' ', $product->category?->slug ?? 'Tour')) }}
                                            </span>
                                            <h3 class="text-sm font-bold text-slate-900 mt-1 line-clamp-2">
                                                <a href="{{ route('public.products.show', ['locale' => app()->getLocale(), 'slug' => $product->slug]) }}" class="hover:text-[#0B5384]">
                                                    {{ $product->title }}
                                                </a>
                                            </h3>
                                            <p class="text-xs text-slate-500 mt-1">{{ $product->duration_text ?: 'Flexible' }}</p>
                                        </div>
                                    </div>
                                    <div class="px-5 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                                        <span class="font-bold text-slate-900">
                                            {{ $product->resolved_pricing['formatted'] ?: $product->resolved_pricing['label'] }}
                                        </span>
                                        <a
                                            href="{{ route('public.products.show', ['locale' => app()->getLocale(), 'slug' => $product->slug]) }}"
                                            class="font-semibold text-[#0B5384] hover:underline"
                                        >
                                            View itinerary &rarr;
                                        </a>
                                    </div>
                                </div>
                            @endforeach
                        </div>
                    @endif
                </div>
            </div>

            <!-- Right Sidebar: Contact & Credentials -->
            <div class="space-y-6">
                <!-- Verified Badge Card -->
                <div class="bg-slate-50 border border-slate-200 rounded-2xl p-6">
                    <h3 class="text-sm font-bold text-slate-900 mb-2">B2B Partner Verification</h3>
                    <p class="text-xs text-slate-600 leading-relaxed mb-4">
                        {{ $dmc->verification_status === 'verified'
                            ? 'Atlas compliance officers have reviewed this DMC\'s commercial trade registration and official tourism operator license.'
                            : 'This organization is currently in the verification pipeline. Complete verification badge will show upon review decision.' }}
                    </p>
                    <div class="flex items-center gap-2 text-xs font-semibold text-emerald-700">
                        <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg>
                        <span>Verified Legal Identity</span>
                    </div>
                </div>

                <!-- Direct Contact Details -->
                <div class="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
                    <h3 class="text-sm font-bold text-slate-900">Company Information</h3>
                    <ul class="text-xs space-y-3 text-slate-600">
                        @if($profile?->business_address)
                            <li>
                                <strong class="block text-slate-800">Address:</strong>
                                <span>{{ $profile->business_address }}</span>
                            </li>
                        @endif
                        @if($profile?->website)
                            <li>
                                <strong class="block text-slate-800">Website:</strong>
                                <a href="{{ $profile->website }}" target="_blank" rel="noopener noreferrer" class="text-[#0B5384] hover:underline">
                                    {{ $profile->website }}
                                </a>
                            </li>
                        @endif
                        @if($profile?->business_email)
                            <li>
                                <strong class="block text-slate-800">Business Email:</strong>
                                <span>{{ $profile->business_email }}</span>
                            </li>
                        @endif
                        @if($profile?->phone)
                            <li>
                                <strong class="block text-slate-800">Phone:</strong>
                                <span>{{ $profile->phone }}</span>
                            </li>
                        @endif
                        @if($profile?->whatsapp)
                            <li>
                                <strong class="block text-slate-800">WhatsApp Desk:</strong>
                                <span>{{ $profile->whatsapp }}</span>
                            </li>
                        @endif
                    </ul>
                </div>
            </div>
        </div>
    </section>
@endcomponent
