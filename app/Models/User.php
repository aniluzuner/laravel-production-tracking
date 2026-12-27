<?php
namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable{
  use Notifiable;

  protected $table = 'users';

  protected $primaryKey = 'id';

  public $timestamps = true;

  protected $fillable = [
    'username',
    'fullname',
    'email',
    'phone',
    'role',
    'password',
    'must_set_password',
  ];

  protected $hidden = [
    'password',
    'remember_token',
  ];

  /**
   * password alanına atanan değer otomatik olarak hashlenir. Zaten hashlenmiş
   * bir değer gelirse (ör. migrate sonrası) tekrar hashlenmez.
   */
  protected function casts(): array
  {
    return [
      'password' => 'hashed',
      'must_set_password' => 'boolean',
    ];
  }

  public function controlledRecords(){
    return $this->hasMany(ProductionRecord::class, 'controller_id');
  }
}
