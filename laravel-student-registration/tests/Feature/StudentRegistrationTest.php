<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class StudentRegistrationTest extends TestCase
{
    use RefreshDatabase;

    public function test_registration_form_is_visible(): void
    {
        $this->get('/students/create')->assertOk();
    }

    public function test_student_can_be_registered(): void
    {
        $response = $this->post('/students', [
            'name' => 'Aanya Sharma',
            'email' => 'aanya@example.com',
            'phone' => '9876543210',
            'course' => 'B.Tech',
            'gender' => 'Female',
            'date_of_birth' => '2005-05-12',
        ]);

        $response->assertRedirect('/students');
        $this->assertDatabaseHas('students', [
            'email' => 'aanya@example.com',
            'name' => 'Aanya Sharma',
        ]);
    }
}
