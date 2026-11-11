<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;
use App\Services\CloudinaryService;

class CloudinaryController extends Controller
{
    public function subir(Request $request, CloudinaryService $cloudinary)
    {
        $request->validate([
            'image' => 'required|image|max:5120',
        ]);

        $resultado = $cloudinary->upload($request->file('image'), 'laravel');

        return response()->json([
            'url' => $resultado['secure_url'],
            'public_id' => $resultado['public_id'],
        ]);
    }

    public function subirImagenCloud(Request $request, CloudinaryService $cloudinary)
    {
        $messages = [
            'image.required' => 'Falta el archivo',
            'image.mimes' => 'Tipo no soportado',
            'image.max' => 'El archivo excede el tamaño máximo permitido',
        ];

        $validator = Validator::make($request->all(), [
            'image' => 'required|image|mimes:jpeg,png,jpg,gif|max:2048',
        ], $messages);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        if ($request->hasFile('image') && $request->file('image')->isValid()) {
            try {
                $file = $request->file('image');

                $originalName = pathinfo($file->getClientOriginalName(), PATHINFO_FILENAME);
                $extension = $file->getClientOriginalExtension();

                $filename = uniqid('img_') . '_' . Str::slug($originalName) . '.' . $extension;

                $resultado = $cloudinary->upload($file, 'laravel', $filename);

                return response()->json([
                    'url' => $resultado['url'],
                    'public_id' => $resultado['public_id'],
                ], 200);

            } catch (\Exception $e) {
                return response()->json(['error' => 'Error al subir la imagen: ' . $e->getMessage()], 500);
            }
        }

        return response()->json(['error' => 'No se recibió ningún archivo.'], 400);
    }

    public function descargarImagenCloud(CloudinaryService $cloudinary, $publicId)
    {
        if (! str_contains($publicId, '/')) {
            $publicId = 'laravel/' . $publicId;
        }

        try {
            $url = $cloudinary->url($publicId);

            if (empty($url)) {
                return response()->json(['error' => 'No existe la imagen'], 404);
            }

            return response()->json(['url' => $url], 200);

        } catch (\Exception $e) {
            return response()->json(['error' => 'Error al obtener la imagen: ' . $e->getMessage()], 500);
        }
    }
}
