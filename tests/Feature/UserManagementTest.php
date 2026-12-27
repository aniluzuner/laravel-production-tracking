<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class UserManagementTest extends TestCase
{
    use RefreshDatabase;

    private function admin(): User
    {
        return User::create([
            'username' => 'admin',
            'fullname' => 'Admin Kullanici',
            'role' => 'Admin',
            'password' => 'AdminPass1',
        ]);
    }

    private function makeEmployee(array $attributes = []): User
    {
        return User::create(array_merge([
            'username' => 'calisan',
            'fullname' => 'Calisan Test',
            'role' => 'Çalışan',
            'password' => 'EskiSifre1',
        ], $attributes));
    }

    public function test_user_created_without_password_sets_password_on_first_login(): void
    {
        $this->actingAs($this->admin());

        $this->post(route('AddUser'), [
            'username' => 'yeni',
            'fullname' => 'Yeni Calisan',
            'role' => 'Çalışan',
            'password' => '',
        ])->assertRedirect(route('calisanlar'));

        $user = User::where('username', 'yeni')->firstOrFail();
        $this->assertTrue($user->must_set_password);

        auth()->logout();

        $this->post('/login', ['username' => 'yeni', 'password' => 'deneme1234'])
            ->assertRedirect(route('uretim'));
        $this->assertAuthenticated();

        $user->refresh();
        $this->assertFalse($user->must_set_password);
        $this->assertTrue(Hash::check('deneme1234', $user->password));
    }

    public function test_user_created_with_password_is_not_flagged_and_can_log_in(): void
    {
        $this->actingAs($this->admin());

        $this->post(route('AddUser'), [
            'username' => 'dolu',
            'fullname' => 'Dolu Calisan',
            'role' => 'Çalışan',
            'password' => 'Calisan123',
        ])->assertRedirect(route('calisanlar'));

        $user = User::where('username', 'dolu')->firstOrFail();
        $this->assertFalse($user->must_set_password);

        auth()->logout();

        $this->post('/login', ['username' => 'dolu', 'password' => 'Calisan123']);
        $this->assertAuthenticated();
    }

    public function test_short_password_is_rejected_when_creating_a_user(): void
    {
        $this->actingAs($this->admin());

        $this->post(route('AddUser'), [
            'username' => 'kisa',
            'fullname' => 'Kisa Sifre',
            'role' => 'Çalışan',
            'password' => 'abc',
        ])->assertSessionHasErrors('password');

        $this->assertNull(User::where('username', 'kisa')->first());
    }

    public function test_editing_with_blank_password_keeps_the_existing_password(): void
    {
        $this->actingAs($this->admin());
        $employee = $this->makeEmployee();

        $this->post(route('EditUser'), [
            'id' => $employee->id,
            'username' => 'calisan',
            'fullname' => 'Calisan Degisti',
            'role' => 'Çalışan',
            'password' => '',
        ])->assertRedirect(route('calisanlar'));

        $employee->refresh();
        $this->assertSame('Calisan Degisti', $employee->fullname);
        $this->assertTrue(Hash::check('EskiSifre1', $employee->password));
    }

    public function test_editing_with_a_new_password_replaces_it_and_clears_the_flag(): void
    {
        $this->actingAs($this->admin());
        $employee = $this->makeEmployee(['must_set_password' => true]);

        $this->post(route('EditUser'), [
            'id' => $employee->id,
            'username' => 'calisan',
            'fullname' => 'Calisan Test',
            'role' => 'Çalışan',
            'password' => 'YeniSifre12',
        ])->assertRedirect(route('calisanlar'));

        $employee->refresh();
        $this->assertFalse($employee->must_set_password);
        $this->assertTrue(Hash::check('YeniSifre12', $employee->password));
    }

    public function test_users_page_does_not_display_password_hashes(): void
    {
        $admin = $this->admin();
        $this->actingAs($admin);
        $employee = $this->makeEmployee();

        $response = $this->get(route('calisanlar'));

        $response->assertOk();
        $response->assertDontSee($admin->fresh()->password);
        $response->assertDontSee($employee->fresh()->password);
        $response->assertDontSee('AdminPass1');
    }
}
