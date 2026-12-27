<?php
namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use App\Models\User;

class LoginController extends Controller{
  public function Login(Request $request){
    $request->validate([
      'username' => 'required|string',
      'password' => 'required|string',
    ]);

    $user = User::where('username', $request->username)->first();

    // İlk giriş: hesabın şifresi henüz belirlenmediyse girilen şifre kaydedilir.
    // Atomik güncelleme sayesinde aynı hesap iki kez "belirlenemez".
    if ($user && $user->must_set_password) {
      if (strlen($request->password) < 8) {
        return redirect()->route('login')
                         ->withErrors(['username' => 'İlk girişte şifre en az 8 karakter olmalıdır.'])
                         ->withInput();
      }

      $claimed = User::whereKey($user->id)
        ->where('must_set_password', true)
        ->update([
          'password' => Hash::make($request->password),
          'must_set_password' => false,
        ]);

      if ($claimed) {
        Auth::login($user->fresh());
        $request->session()->regenerate();
        return redirect()->route('uretim');
      }
    }

    if (Auth::attempt(['username' => $request->username, 'password' => $request->password])) {
      $request->session()->regenerate();
      return redirect()->route('uretim');
    }

    return redirect()->route('login')
                     ->withErrors(['username' => 'Kullanıcı adı ya da şifre yanlış!'])
                     ->withInput();
  }

  public function Logout(Request $request){
    Auth::logout();
    $request->session()->invalidate();
    $request->session()->regenerateToken();
    return redirect()->route('/');
  }
}
