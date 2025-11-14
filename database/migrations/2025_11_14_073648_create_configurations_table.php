<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('configurations', function (Blueprint $table) {
            $table->id();
            //origin reference
            $table->uuid('origin_id');
            $table->foreign('origin_id')
                    ->references('id')->on('origins')
                    ->cascadeOnDelete();
            //destination reference
            $table->uuid('destination_id');
            $table->foreign('destination_id')
                    ->references('id')->on('destinations')
                    ->cascadeOnDelete();
            $table->unique(['origin_id', 'destination_id']);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('configurations');
    }
};
