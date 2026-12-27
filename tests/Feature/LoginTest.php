<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Tests\TestCase;

class LoginTest extends TestCase
{
    use RefreshDatabase;

    private function makeUser(array $attributes = []): User
    {
        return User::create(array_merge([
            'username' => 'ahmet',
            'fullname' => 'Ahmet Test',
            'role' => 'Admin',
            'password' => 'Secret123!',
        ], $attributes));
    }

    public function test_correct_password_logs_in_and_redirects_to_production_list(): void
    {
        $this->makeUser();

        $response = $this->post('/login', ['username' => 'ahmet', 'password' => 'Secret123!']);

        $response->assertRedirect(route('uretim'));
        $this->assertAuthenticated();
    }

    public function test_wrong_password_is_rejected(): void
    {
        $this->makeUser();

        $response = $this->post('/login', ['username' => 'ahmet', 'password' => 'yanlis-sifre']);

        $response->assertSessionHasErrors('username');
        $this->assertGuest();
    }

    public function test_unknown_username_is_rejected(): void
    {
        $response = $this->post('/login', ['username' => 'yok', 'password' => 'Secret123!']);

        $response->assertSessionHasErrors('username');
        $this->assertGuest();
    }

    public function test_password_is_stored_hashed(): void
    {
        $user = $this->makeUser();

        $this->assertNotSame('Secret123!', $user->password);
        $this->assertTrue(Hash::check('Secret123!', $user->password));
    }

    public function test_first_login_on_account_without_password_sets_the_password(): void
    {
        $user = $this->makeUser([
            'username' => 'yeni',
            'password' => Str::random(64),
            'must_set_password' => true,
        ]);

        $response = $this->post('/login', ['username' => 'yeni', 'password' => 'Yeni12345']);

        $response->assertRedirect(route('uretim'));
        $this->assertAuthenticated();

        $user->refresh();
        $this->assertFalse($user->must_set_password);
        $this->assertTrue(Hash::check('Yeni12345', $user->password));
    }

    public function test_first_login_rejects_a_password_shorter_than_eight_characters(): void
    {
        $original = Str::random(64);
        $user = $this->makeUser([
            'username' => 'kisa',
            'password' => $original,
            'must_set_password' => true,
        ]);

        $response = $this->post('/login', ['username' => 'kisa', 'password' => 'kisa']);

        $response->assertSessionHasErrors('username');
        $this->assertGuest();

        $user->refresh();
        $this->assertTrue($user->must_set_password);
        $this->assertFalse(Hash::check('kisa', $user->password));
    }

    public function test_only_the_first_login_claims_the_password(): void
    {
        $this->makeUser([
            'username' => 'bir_kez',
            'password' => Str::random(64),
            'must_set_password' => true,
        ]);

        $this->post('/login', ['username' => 'bir_kez', 'password' => 'Birinci123']);
        $this->assertAuthenticated();

        auth()->logout();

        $this->post('/login', ['username' => 'bir_kez', 'password' => 'Ikinci123']);
        $this->assertGuest();

        $this->post('/login', ['username' => 'bir_kez', 'password' => 'Birinci123']);
        $this->assertAuthenticated();
    }

    public function test_logout_ends_the_session(): void
    {
        $user = $this->makeUser();
        $this->actingAs($user);

        $this->get('/logout');

        $this->assertGuest();
    }

    public function test_protected_pages_redirect_guests_to_login(): void
    {
        $this->get('/uretim')->assertRedirect('/login');
    }
}
