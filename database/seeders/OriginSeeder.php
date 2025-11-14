<?php

namespace Database\Seeders;

use App\Models\Origin;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\File;

class OriginSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $path = database_path('seeders/data/test-data.json');
        $json = File::get($path);
        $data = json_decode($json, true);

        foreach ($data['origins'] as $origin) {
            Origin::updateOrCreate(
                ['id' => $origin['id']],
                [
                    'name'        => $origin['name'],
                    'image'       => $origin['image'] ?? null,
                    'description' => $origin['description'] ?? null,
                ]
            );
        }
    }
}
