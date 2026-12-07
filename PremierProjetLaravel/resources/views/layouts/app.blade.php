<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>@yield('title') - Gestion commerciale</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 0; background: #f4f6f9; }
        nav { background: #1e3a8a; padding: 12px 24px; display: flex; gap: 16px; }
        nav a { color: #fff; text-decoration: none; }
        nav a.active { font-weight: bold; text-decoration: underline; }
        main { max-width: 1050px; margin: 24px auto; background: #fff; padding: 24px; border-radius: 8px; }
        h1 { color: #1e3a8a; }
        table { width: 100%; border-collapse: collapse; }
        th, td { border: 1px solid #ccc; padding: 8px; text-align: left; }
        th { background: #1e3a8a; color: #fff; }
    </style>
</head>
<body>
    <nav>
        <a href="{{ route('accueil') }}" class="{{ request()->routeIs('accueil') ? 'active' : '' }}">Accueil</a>
        <a href="{{ route('fournisseurs') }}" class="{{ request()->routeIs('fournisseurs') ? 'active' : '' }}">Fournisseurs</a>
        <a href="{{ route('articles') }}" class="{{ request()->routeIs('articles') ? 'active' : '' }}">Articles</a>
        <a href="{{ route('clients') }}" class="{{ request()->routeIs('clients') ? 'active' : '' }}">Clients</a>
        <a href="{{ route('commandes') }}" class="{{ request()->routeIs('commandes') ? 'active' : '' }}">Commandes</a>
    </nav>
    <main>
        @yield('content')
    </main>
</body>
</html>
