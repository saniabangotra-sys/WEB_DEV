<?php

use Illuminate\Support\Facades\Artisan;

Artisan::command('about-project', function () {
    $this->comment('Laravel Student Registration learning project.');
})->purpose('Display a short project description');
