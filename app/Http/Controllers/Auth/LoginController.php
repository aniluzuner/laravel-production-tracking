<?php
namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class LoginController extends Controller{
  public function Login(Request $request){
    $request->validate([
      'username' => 'required|string',
      'password' => 'required|string',
    ]);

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
