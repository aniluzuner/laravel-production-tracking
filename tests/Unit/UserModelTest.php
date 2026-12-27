<?php

namespace Tests\Unit;

use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class UserModelTest extends TestCase
{
    public function test_password_is_hashed_when_assigned(): void
    {
        $user = new User(['password' => 'Plain12345']);

        $this->assertNotSame('Plain12345', $user->password);
        $this->assertTrue(Hash::check('Plain12345', $user->password));
    }

    public function test_password_is_hidden_from_array_output(): void
    {
        $user = new User(['username' => 'x', 'password' => 'Plain12345']);

        $this->assertArrayNotHasKey('password', $user->toArray());
    }
}
