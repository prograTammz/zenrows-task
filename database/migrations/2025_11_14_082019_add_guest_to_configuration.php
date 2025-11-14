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
        Schema::table('configurations', function (Blueprint $table) {
            ////guest session reference
            $table->uuid('guest_session_id');
            $table->foreign('guest_session_id')
                    ->references('id')->on('guest_sessions')
                    ->cascadeOnDelete();
            $table->unique(['origin_id', 'destination_id', 'guest_session_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('configuration', function (Blueprint $table) {
            //
        });
    }
};
