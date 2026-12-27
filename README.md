# Production Tracking System

A Laravel web application for tracking and reporting production processes: productions, steps, task assignments to employees, and reports.

## Features

- Create, edit and delete productions with their steps (CRUD)
- Assign tasks to employees and track start, pause and completion
- Server-side tables with search, sorting and pagination (DataTables)
- Role-based access: **Admin**, **Controller** (Kontrolcü), **Inspector** (Denetleyici), **Employee** (Çalışan)
- User management for administrators
- Employee accounts created automatically when a new name is assigned to a task; the password is set on first login
- Reports and notifications

## Tech Stack

| Area        | Technology                                                        |
|-------------|-------------------------------------------------------------------|
| Backend     | PHP 8.2+, Laravel 11                                              |
| Database    | MySQL 8                                                           |
| Frontend    | Blade, AdminLTE (Bootstrap 4), jQuery, DataTables                 |
| Tables      | [yajra/laravel-datatables-oracle](https://github.com/yajra/laravel-datatables) |
| Documents   | [PHPOffice/PHPWord](https://github.com/PHPOffice/PHPWord)         |
| Unit tests  | Jest (JavaScript), PHPUnit (backend)                              |
| E2E tests   | Playwright (Chromium)                                             |
| CI          | GitHub Actions                                                    |

## Requirements

- PHP 8.2 or higher, with `pdo_mysql`, `mbstring`, `xml`, `curl`, `zip`, `dom`, `fileinfo`, `gd`
- Composer
- Node.js 22 or higher and npm
- MySQL 8

## Installation

```bash
# 1. Clone the repository
git clone https://github.com/aniluzuner/laravel-production-tracking.git
cd laravel-production-tracking

# 2. Install PHP and JavaScript dependencies
composer install
npm install

# 3. Create the environment file and application key
cp .env.example .env
php artisan key:generate
```

Create a database in MySQL, then set the connection in `.env`:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=production_tracking
DB_USERNAME=your_user
DB_PASSWORD=your_password
```

Run the migrations and start the server:

```bash
php artisan migrate
php artisan serve
```

The application is available at `http://localhost:8000`.

### Creating the first administrator

The application has no seeded users. Create the first `Admin` account once, for example with Tinker:

```bash
php artisan tinker
```

```php
App\Models\User::create([
    'username' => 'admin',
    'fullname' => 'System Administrator',
    'role'     => 'Admin',
    'password' => 'choose-a-strong-password',   // hashed automatically
]);
```

Passwords are hashed automatically by the `User` model.

## Employee Accounts and Passwords

- When a task is assigned to a name that does not exist yet, an employee account is created automatically with the role **Çalışan**. The account has no password yet.
- The employee (or an administrator at the employee's workstation) signs in with the username and chooses a password of at least 8 characters on first login. The password is hashed and saved, and the account is then used normally.
- Administrators can also set or change a password from **Kullanıcılar** (Users). Leaving the password blank when editing keeps the current password.
- Accounts whose password has not been set are marked "Şifre belirlenmedi" in the user list. Until a password is set, the first person to sign in with that username sets the password. Administrators should check this list and set passwords right after creating accounts.

## Testing

### Jest (JavaScript unit tests)

```bash
npm test
```

Tests live in `tests/js/`. Formatting helpers are in `resources/js/utils/formatters.js`.

### PHPUnit (backend tests)

PHPUnit uses a dedicated MySQL database. Tests call `RefreshDatabase`, so **the database name must contain `test`**.

```bash
mysql -u root -p -e "CREATE DATABASE production_tracking_test;"
php artisan test
```

`phpunit.xml` sets `DB_CONNECTION=mysql` and `DB_DATABASE=production_tracking_test`. The host, port and credentials come from `.env`, so make sure they point to your MySQL server.

### Playwright (end-to-end tests)

```bash
npx playwright install chromium
npm run test:e2e
```

The E2E suite rebuilds its own database on every run (`migrate:fresh`) and seeds test users with the roles Admin, Kontrolcü, Denetleyici and Çalışan. Configure it with environment variables:

| Variable           | Default                       |
|--------------------|-------------------------------|
| `E2E_DB_HOST`      | `127.0.0.1`                   |
| `E2E_DB_PORT`      | `3306`                        |
| `E2E_DB_DATABASE`  | `production_tracking_e2e`     |
| `E2E_DB_USERNAME`  | `root`                        |
| `E2E_DB_PASSWORD`  | (empty)                       |
| `E2E_PORT`         | `8000`                        |

The database name must contain `e2e` or `test`, otherwise the setup refuses to run. Do not point these variables at a development or production database.

Run everything:

```bash
npm run test:all   # Jest + Playwright
php artisan test   # PHPUnit
```

## Continuous Integration

`.github/workflows/tests.yml` runs three jobs on every push to `main`, on pull requests, and on demand:

- **jest**: Node 22, `npm ci`, Jest with coverage.
- **phpunit**: PHP 8.2, Composer, MySQL 8 service, `php artisan test`.
- **playwright**: PHP 8.2, Composer, MySQL 8 service, Chromium; the HTML report and failure traces are uploaded as artifacts.

## Project Structure

```
app/
  Http/Controllers/   Controllers (Auth, Admin, Production, Stok, Irsaliye, Musteri)
  Models/             Eloquent models (User, Production, ProductionStep, ProductionRecord)
database/
  migrations/         Schema and data migrations
  seeders/            E2ETestUsersSeeder (test users, non-production only)
e2e/                  Playwright specs and helpers
resources/
  js/utils/           Framework-independent JavaScript helpers
  views/              Blade templates
routes/web.php        Web routes
tests/
  Feature/            PHPUnit feature tests
  Unit/               PHPUnit unit tests
  js/                 Jest tests
```

## Known Limitations

- Only the core production modules have migrations. The stock (`stok`), delivery note (`irsaliye`) and customer (`musteri`) modules reference tables that are not created by the migrations yet.
- Route-level authorization is incomplete. Some pages, such as the production list, do not check the user's role on the server; only the sidebar hides them.
- There is no password reset flow. Administrators set passwords from the Users page.

## License

This project is released under the [MIT License](https://opensource.org/licenses/MIT).
