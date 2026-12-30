# Laravel Student Registration

A beginner-friendly Laravel 12 project demonstrating routes, controllers, Eloquent models, migrations, Blade views, validation, and SQLite persistence.

## Requirements
- PHP 8.2 or newer
- Composer
- PHP extensions required by Laravel (including PDO and pdo_sqlite)

## Setup
1. Extract the ZIP.
2. Open a terminal in this folder.
3. Install dependencies:
   ```bash
   composer install
   ```
4. Create the environment file:
   ```bash
   cp .env.example .env
   ```
   On Windows PowerShell, use:
   ```powershell
   Copy-Item .env.example .env
   ```
5. Generate the application key:
   ```bash
   php artisan key:generate
   ```
6. Create the SQLite database file if it does not exist:
   - Windows PowerShell:
     ```powershell
     New-Item database/database.sqlite -ItemType File
     ```
   - macOS/Linux:
     ```bash
     touch database/database.sqlite
     ```
7. Run database migrations:
   ```bash
   php artisan migrate
   ```
8. Start the server:
   ```bash
   php artisan serve
   ```
9. Open http://127.0.0.1:8000

## Pages
- `/students/create` — registration form
- `/students` — registered students list

## What this demonstrates
- `routes/web.php`: route definitions
- `StudentController`: request handling and validation
- `Student` model: Eloquent mass assignment
- migration: database schema
- Blade templates: HTML rendering and escaped output
- `@csrf`: CSRF protection
- SQLite: persistent local database

This is a learning project. It does not include authentication, editing, deletion, or production deployment configuration.
