@props([
    'type' => 'website',
    'data' => [],
])

@php
    $schema = match($type) {
        'organization' => [
            '@context' => 'https://schema.org',
            '@type' => 'Organization',
            'name' => $data['name'] ?? config('app.name', 'DMCS Network'),
            'url' => $data['url'] ?? url('/'),
            'description' => $data['description'] ?? __('public.tagline'),
            'logo' => $data['logo'] ?? asset('favicon.ico'),
        ],
        'breadcrumb' => [
            '@context' => 'https://schema.org',
            '@type' => 'BreadcrumbList',
            'itemListElement' => collect($data['items'] ?? [])->map(fn ($item, $idx) => [
                '@type' => 'ListItem',
                'position' => $idx + 1,
                'name' => $item['name'],
                'item' => $item['url'] ?? null,
            ])->values()->all(),
        ],
        'product' => [
            '@context' => 'https://schema.org',
            '@type' => 'TouristTrip',
            'name' => $data['name'] ?? '',
            'description' => $data['description'] ?? '',
            'touristType' => 'B2B Travel Groups & Leisure',
            'offers' => !empty($data['price']) ? [
                '@type' => 'Offer',
                'price' => $data['price'],
                'priceCurrency' => $data['currency'] ?? 'USD',
                'availability' => 'https://schema.org/InStock',
            ] : null,
            'provider' => [
                '@type' => 'Organization',
                'name' => $data['dmc_name'] ?? '',
            ],
        ],
        default => [
            '@context' => 'https://schema.org',
            '@type' => 'WebSite',
            'name' => config('app.name', 'DMCS Network'),
            'url' => url('/'),
            'description' => __('public.hero.subtitle'),
        ],
    };
@endphp

<script type="application/ld+json">
{!! json_encode(array_filter($schema), JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT) !!}
</script>
