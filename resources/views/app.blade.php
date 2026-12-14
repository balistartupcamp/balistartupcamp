<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" @class(['dark' => ($appearance ?? 'system') == 'dark'])>

<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <title inertia>{{ config('app.name', 'Bali Startup Camp 2026') }}</title>

    <link rel="icon" href="/favicon.ico" sizes="any">
    <link rel="icon" href="/favicon.svg" type="image/svg+xml">
    <link rel="apple-touch-icon" href="/apple-touch-icon.png">

    <!-- Open Graph Meta -->
    <meta property="og:title" content="Bali Startup Camp 2026" />
    <meta property="og:description" content="Bali Startup Camp 2026 - Ideas to Reality. Bootcamp 3 hari Primakara University untuk membangun startup dari ide hingga pitching." />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="https://balistartupcamp.com" />
    <meta property="og:image" content="https://balistartupcamp.com/assets/images/hero-image.webp" />

    <!-- Twitter Card (opsional tapi disarankan) -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:image" content="https://balistartupcamp.com/assets/images/hero-image.webp" />

    {{-- GOOGLE FONT --}}
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300..700&display=swap" rel="stylesheet">

    @viteReactRefresh
    @vite(['resources/js/app.tsx', "resources/js/pages/{$page['component']}.tsx"])
    @inertiaHead
</head>

<body class="font-sans antialiased">
    @inertia
</body>

</html>
