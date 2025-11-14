<?php

namespace Database\Seeders;

use App\Models\Destination;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\File;

class DestinationSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $path = database_path('seeders/data/test-data.json');
        $json = File::get($path);
        $data = json_decode($json, true);

        foreach ($data['destinations'] as $destination) {
            Destination::updateOrCreate(
                ['id' => $destination['id']],
                [
                    'name'        => $destination['name'],
                    'image'       => $destination['image'] ?? null,
                    'description' => $destination['description'] ?? null,
                ]
            );
        }
    }
}
