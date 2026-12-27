<?php

namespace Tests\Feature;

use App\Models\Production;
use App\Models\ProductionStep;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class EmployeeAssignmentTest extends TestCase
{
    use RefreshDatabase;

    private function controller(): User
    {
        return User::create([
            'username' => 'kontrolcu',
            'fullname' => 'Kontrolcu Test',
            'role' => 'Kontrolcü',
            'password' => 'KontrolPass1',
        ]);
    }

    private function step(): ProductionStep
    {
        $production = Production::create(['title' => 'Test Üretim', 'stock_code' => 'STK-1']);

        return ProductionStep::create([
            'production_id' => $production->id,
            'title' => 'Kesim',
            'time' => 10,
        ]);
    }

    /** Görev atar; kayıtsız isimler için hesap açılması beklenir. */
    private function assign(array $employees)
    {
        $controller = $this->controller();
        $this->actingAs($controller);

        return $this->post(route('AddProductionRecord'), [
            'mps' => 'MPS-1',
            'quantity' => 5,
            'controller_id' => $controller->id,
            'taskStep' => [[
                'step_id' => $this->step()->id,
                'employees' => $employees,
                'description' => 'Test açıklaması',
            ]],
        ]);
    }

    public function test_unknown_employee_gets_an_account_without_a_password(): void
    {
        $this->assign(['Ali Yılmaz']);

        $user = User::where('fullname', 'Ali Yılmaz')->firstOrFail();

        $this->assertSame('Çalışan', $user->role);
        $this->assertTrue($user->must_set_password);
        $this->assertSame(str_replace(' ', '', strtolower('Ali Yılmaz')), $user->username);
        $this->assertFalse(Hash::check($user->username, $user->password), 'Kullanıcı adı şifre olmamalı.');
    }

    public function test_existing_employee_is_not_duplicated_or_modified(): void
    {
        $existing = User::create([
            'username' => 'velikaya',
            'fullname' => 'Veli Kaya',
            'role' => 'Çalışan',
            'password' => 'VeliPass123',
        ]);
        $before = $existing->password;

        $this->assign(['Veli Kaya']);

        $this->assertSame(1, User::where('fullname', 'Veli Kaya')->count());
        $existing->refresh();
        $this->assertSame($before, $existing->password);
        $this->assertFalse($existing->must_set_password);
    }

    public function test_same_name_twice_in_one_request_creates_a_single_account(): void
    {
        $this->assign(['Ayşe Demir', 'Ayşe Demir']);

        $this->assertSame(1, User::where('fullname', 'Ayşe Demir')->count());
    }

    public function test_newly_assigned_employee_sets_password_on_first_login(): void
    {
        $this->assign(['Can Öz']);
        $employee = User::where('fullname', 'Can Öz')->firstOrFail();

        auth()->logout();

        $this->post('/login', ['username' => $employee->username, 'password' => 'CanPass123']);

        $this->assertAuthenticated();
        $employee->refresh();
        $this->assertFalse($employee->must_set_password);
        $this->assertTrue(Hash::check('CanPass123', $employee->password));
    }
}
