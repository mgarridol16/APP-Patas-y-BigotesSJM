<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Nueva contraseña - App Patas & Bigotes</title>
</head>
<body>
    <div>
        <div>
            <h1>Patas & Bigotes</h1>
        </div>
        <div>
            <p>Hola <strong>{{ $user->name ?? 'Usuario' }}</strong>,</p>

            <p>Has cambiado tu contraseña. Tu nueva contraseña es:</p>

            <p><strong>{{ $password }}</strong></p>

            <p>Guárdala en un lugar seguro, con ella podrás iniciar sesión en la app.</p>
        </div>
        <div>
            <p>{{ date('Y') }}</p>
        </div>
    </div>
</body>
</html>
