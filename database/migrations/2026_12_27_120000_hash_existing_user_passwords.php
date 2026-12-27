<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

/**
 * Düz metin olarak saklanan mevcut şifreleri bcrypt ile hashler.
 *
 * Daha önce şifreler hashlenmeden kaydediliyordu. password_get_info() ile
 * algoritması tanınmayan (yani zaten hashlenmemiş) değerler tespit edilip
 * güncellenir; hali hazırda hashlenmiş şifrelere dokunulmaz.
 *
 * Bu işlem geri alınamaz: düz metin şifreler geri yazılmaz.
 */
return new class extends Migration
{
    public function up(): void
    {
        DB::table('users')
            ->select(['id', 'password'])
            ->orderBy('id')
            ->chunkById(200, function ($users) {
                foreach ($users as $user) {
                    if (password_get_info((string) $user->password)['algo'] !== null) {
                        continue;
                    }

                    DB::table('users')
                        ->where('id', $user->id)
                        ->update(['password' => Hash::make($user->password)]);
                }
            });
    }

    public function down(): void
    {
        // Geri alınamaz; bilerek boş bırakıldı.
    }
};
