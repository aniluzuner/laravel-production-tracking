<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use RuntimeException;

/**
 * Playwright E2E testleri için sabit kullanıcılar oluşturur.
 *
 * Şifreler User modelindeki 'hashed' cast sayesinde otomatik hashlenir. Bu
 * kullanıcılar yalnızca test veritabanında oluşturulur ve production'da çalışmaz.
 */
class E2ETestUsersSeeder extends Seeder
{
    public const PASSWORD = 'Test1234!';

    public function run(): void
    {
        if (app()->environment('production')) {
            throw new RuntimeException('E2E test kullanıcıları production ortamında oluşturulamaz.');
        }

        $users = [
            ['username' => 'e2e_admin',       'role' => 'Admin',        'fullname' => 'E2E Admin'],
            ['username' => 'e2e_kontrolcu',   'role' => 'Kontrolcü',    'fullname' => 'E2E Kontrolcü'],
            ['username' => 'e2e_denetleyici', 'role' => 'Denetleyici',  'fullname' => 'E2E Denetleyici'],
            ['username' => 'e2e_calisan',     'role' => 'Çalışan',      'fullname' => 'E2E Çalışan'],
        ];

        foreach ($users as $user) {
            User::updateOrCreate(
                ['username' => $user['username']],
                [
                    'fullname' => $user['fullname'],
                    'role'     => $user['role'],
                    'password' => self::PASSWORD,
                ]
            );
        }
    }
}
