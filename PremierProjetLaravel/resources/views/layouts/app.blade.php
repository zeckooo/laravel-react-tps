<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>@yield('title', 'Mon site Laravel')</title>
    <style>
        body { margin: 0; font-family: Arial, sans-serif; background: #f4f7fb; color: #18324a; }
        header { background: #1e3a5f; color: white; padding: 18px 8%; }
        nav a { display: inline-block; margin: 5px 10px; color: white; text-decoration: none; }
        nav a:hover { text-decoration: underline; }
        main { max-width: 850px; margin: 36px auto; padding: 28px; background: white; border-radius: 12px; }
        .btn { display: inline-block; padding: 11px 16px; background: #1876a3; color: white; text-decoration: none; border-radius: 6px; }
        footer { text-align: center; color: #607080; padding: 24px; }
        table { width: 100%; border-collapse: collapse; margin-top: 16px; background: white; }
        th, td { border: 1px solid #d7dfe8; padding: 10px; text-align: left; }
        th { background: #1E3A5F; color: white; }
        tbody tr:nth-child(even) { background: #f2f6fa; }
        h1 { color: #1E3A5F; }
    </style>
</head>
<body>
    <header>
        <h2>Mon premier site Laravel</h2>
        <nav>
            <a href="{{ route('accueil') }}">Accueil</a>
            <a href="{{ route('services') }}">Services</a>
            <a href="{{ route('contact') }}">Contact</a>
            <a href="{{ route('fournisseurs') }}">Fournisseurs</a>
            <a href="{{ route('articles') }}">Articles</a>
            <a href="{{ route('clients') }}">Clients</a>
            <a href="{{ route('commandes') }}">Commandes</a>
        </nav>
    </header>
    <main>@yield('content')</main>
    <footer>TP02 Laravel — Site pédagogique</footer>
</body>
</html>
