@props([
    'seo' => [],
])

@php
    $currentLocale = app()->getLocale();
    $supportedLocales = ['en', 'fr', 'es'];
    $routeName = $seo['routeName'] ?? 'public.home';
    $routeParams = $seo['routeParams'] ?? [];
    $title = $seo['title'] ?? config('app.name', 'DMCS Network');
    $description = $seo['description'] ?? __('public.hero.subtitle');
    $noindex = (bool) ($seo['noindex'] ?? false);
    $canonicalUrl = route($routeName, array_merge($routeParams, ['locale' => $currentLocale]));
@endphp

<title>{{ $title }}</title>
<meta name="description" content="{{ $description }}">

@if($noindex)
    <meta name="robots" content="noindex, follow">
@else
    <meta name="robots" content="index, follow">
@endif

<link rel="canonical" href="{{ $canonicalUrl }}">

{{-- Hreflang alternates --}}
@foreach($supportedLocales as $altLocale)
    <link rel="alternate" hreflang="{{ $altLocale }}" href="{{ route($routeName, array_merge($routeParams, ['locale' => $altLocale])) }}">
@endforeach
<link rel="alternate" hreflang="x-default" href="{{ route($routeName, array_merge($routeParams, ['locale' => 'en'])) }}">

{{-- Open Graph --}}
<meta property="og:type" content="{{ $seo['og_type'] ?? 'website' }}">
<meta property="og:title" content="{{ $title }}">
<meta property="og:description" content="{{ $description }}">
<meta property="og:url" content="{{ $canonicalUrl }}">
<meta property="og:site_name" content="{{ config('app.name', 'DMCS Network') }}">
<meta property="og:locale" content="{{ str_replace('-', '_', $currentLocale) }}">

{{-- Twitter Card --}}
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{{ $title }}">
<meta name="twitter:description" content="{{ $description }}">
