<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class PasswordHashMigrationTest extends TestCase
{
    use RefreshDatabase;

    public function test_plaintext_passwords_are_hashed_and_existing_hashes_are_kept(): void
    {
        DB::table('users')->insert([
            [
                'username' => 'duz_metin',
                'fullname' => 'Duz Metin',
                'role' => 'Çalışan',
                'password' => 'DuzMetin12',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'username' => 'hashli',
                'fullname' => 'Hashli',
                'role' => 'Çalışan',
                'password' => Hash::make('HashliSifre1'),
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);

        $migration = require database_path('migrations/2026_12_27_120000_hash_existing_user_passwords.php');
        $migration->up();

        $plain = DB::table('users')->where('username', 'duz_metin')->value('password');
        $this->assertNotSame('DuzMetin12', $plain);
        $this->assertTrue(Hash::check('DuzMetin12', $plain));

        $hashed = DB::table('users')->where('username', 'hashli')->value('password');
        $this->assertTrue(Hash::check('HashliSifre1', $hashed), 'Zaten hashli şifre değiştirilmemeli.');
    }
}
