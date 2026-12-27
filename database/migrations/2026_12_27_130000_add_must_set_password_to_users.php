<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Şifresi henüz belirlenmemiş hesaplar için bayrak.
 *
 * true olan hesapta ilk girişte girilen şifre, hesabın şifresi olarak kaydedilir.
 * Mevcut kullanıcılar false ile başlar ve hashli şifreleri korunur.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->boolean('must_set_password')->default(false)->after('password');
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn('must_set_password');
        });
    }
};
