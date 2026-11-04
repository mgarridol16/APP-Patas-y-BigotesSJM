<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Notificación App Patas & Bigotes</title>
</head>
<body>
    <div>
        <div>
            <h1>Patas & Bigotes</h1>
        </div>
        <div>
            <p>Hola <strong>{{ $user->name ?? $user['name'] ?? 'Usuario' }}</strong>,</p>

            <p>Gracias por acceder a nuestra App</p>
        </div>
        <div>
            <p>{{ date('Y') }}</p>
        </div>
    </div>
</body>
</html>
