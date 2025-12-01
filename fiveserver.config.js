module.exports = {
  php: "C:\\laragon\\bin\\php\\php-8.3.25-nts-Win32-vs16\\php.exe"
};


// ...existing code...
<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <title>{{ config('app.name', 'Laravel') }}</title>

    <!-- Fonts -->
    <link rel="stylesheet" href="/shared-assets/misc/link-element-exsample.css">

    <!-- Styles / Scripts -->
    @if (file_exists(public_path('build/manifest.json')) || file_exists(public_path('hot')))
        @vite(['resources/css/app.css', 'resources/js/app.js'])
    @else
        <style>
            /* trimmed: compiled Tailwind CSS */
        </style>
    @endif
</head>
<body>
    <!-- ... --></body>
