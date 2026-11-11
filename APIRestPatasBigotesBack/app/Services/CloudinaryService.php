<?php

namespace App\Services;

use Cloudinary\Cloudinary;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Str;
use RuntimeException;

class CloudinaryService
{
    protected Cloudinary $cloudinary;

    public function __construct()
    {
        $url = config('services.cloudinary.url');

        if (empty($url)) {
            throw new RuntimeException('CLOUDINARY_URL no está configurada en .env');
        }

        $this->cloudinary = new Cloudinary($url);
    }

    /**
     * Sube un archivo a Cloudinary y devuelve su URL pública y public_id.
     *
     * @param UploadedFile $file Archivo subido por el usuario
     * @param string $folder Carpeta en Cloudinary
     * @param string|null $filename Nombre completo del archivo (con extensión); sin él, Cloudinary genera el public_id
     */
    public function upload(UploadedFile $file, string $folder = 'laravel', ?string $filename = null): array
    {
        $options = [
            'resource_type' => 'image',
        ];

        if ($filename !== null && $filename !== '') {
            // El public_id ya incluye la carpeta; no pasar folder para evitar duplicarla
            $options['public_id'] = $folder . '/' . Str::beforeLast($filename, '.');
        } else {
            $options['folder'] = $folder;
        }

        $response = $this->cloudinary->uploadApi()->upload($file->getRealPath(), $options);

        $data = $response->getArrayCopy();

        return [
            'url' => $data['secure_url'] ?? $data['url'] ?? null,
            'secure_url' => $data['secure_url'] ?? null,
            'public_id' => $data['public_id'] ?? null,
        ];
    }

    /**
     * Genera la URL de entrega de un asset a partir de su public_id.
     */
    public function url(string $publicId, string $assetType = 'image'): string
    {
        return match ($assetType) {
            'video' => (string) $this->cloudinary->video($publicId)->toUrl(),
            'raw' => (string) $this->cloudinary->raw($publicId)->toUrl(),
            default => (string) $this->cloudinary->image($publicId)->toUrl(),
        };
    }

    /**
     * Elimina un asset de Cloudinary.
     */
    public function delete(string $publicId, string $assetType = 'image'): void
    {
        $this->cloudinary->uploadApi()->destroy($publicId, [
            'resource_type' => $assetType,
        ]);
    }

    public function client(): Cloudinary
    {
        return $this->cloudinary;
    }
}
