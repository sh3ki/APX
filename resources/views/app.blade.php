<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        <meta name="theme-color" content="#0750b4">
        <meta name="csrf-token" content="{{ csrf_token() }}">
        <link rel="icon" href="/images/home/CARGOSPACE%20Logo%20on%20White%20Square.png" type="image/png">
        <link rel="apple-touch-icon" href="/images/home/CARGOSPACE%20Logo%20on%20White%20Square.png">

        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.tsx', "resources/js/pages/{$page['component']}.tsx"])
        <x-inertia::head>
            <title>{{ config('app.name', 'Laravel') }}</title>
        </x-inertia::head>
    </head>
    <body>
        <x-inertia::app />
    </body>
</html>
