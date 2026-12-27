<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

/**
 * production_steps.time sütununu INT'ten DOUBLE(8,2)'ye çevirir.
 *
 * Schema::table(...)->change() kullanılmıyor: Laravel 11'de bu işlem
 * doctrine/dbal paketini gerektirir ve projenin composer.lock dosyasında
 * bu paket yok. MySQL'in ALTER TABLE ifadesi doğrudan yazıldı.
 */
return new class extends Migration
{
    public function up(): void
    {
        DB::statement('ALTER TABLE `production_steps` MODIFY `time` DOUBLE(8, 2) NOT NULL');
    }

    public function down(): void
    {
        DB::statement('ALTER TABLE `production_steps` MODIFY `time` INT NOT NULL');
    }
};
