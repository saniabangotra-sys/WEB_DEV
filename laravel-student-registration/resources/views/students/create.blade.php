@extends('layouts.app')

@section('title', 'Register Student')

@section('content')
    <h1 class="page-heading">Student registration</h1>
    <p class="subheading">Enter the details below to add a student record.</p>

    <section class="card">
        <form method="POST" action="{{ route('students.store') }}">
            @csrf

            <div class="form-grid">
                <div class="field">
                    <label for="name">Full name</label>
                    <input id="name" name="name" type="text" value="{{ old('name') }}" placeholder="e.g. Aanya Sharma" required maxlength="100">
                    @error('name') <div class="error">{{ $message }}</div> @enderror
                </div>

                <div class="field">
                    <label for="email">Email address</label>
                    <input id="email" name="email" type="email" value="{{ old('email') }}" placeholder="student@example.com" required maxlength="150">
                    @error('email') <div class="error">{{ $message }}</div> @enderror
                </div>

                <div class="field">
                    <label for="phone">Phone number</label>
                    <input id="phone" name="phone" type="tel" inputmode="numeric" pattern="[0-9]{10}" maxlength="10" value="{{ old('phone') }}" placeholder="10-digit mobile number" required>
                    @error('phone') <div class="error">{{ $message }}</div> @enderror
                </div>

                <div class="field">
                    <label for="course">Course</label>
                    <select id="course" name="course" required>
                        <option value="">Choose a course</option>
                        @foreach (['B.Tech', 'BCA', 'BBA', 'MBA'] as $course)
                            <option value="{{ $course }}" @selected(old('course') === $course)>{{ $course }}</option>
                        @endforeach
                    </select>
                    @error('course') <div class="error">{{ $message }}</div> @enderror
                </div>

                <div class="field">
                    <label for="gender">Gender</label>
                    <select id="gender" name="gender" required>
                        <option value="">Select an option</option>
                        @foreach (['Female', 'Male', 'Other'] as $gender)
                            <option value="{{ $gender }}" @selected(old('gender') === $gender)>{{ $gender }}</option>
                        @endforeach
                    </select>
                    @error('gender') <div class="error">{{ $message }}</div> @enderror
                </div>

                <div class="field">
                    <label for="date_of_birth">Date of birth</label>
                    <input id="date_of_birth" name="date_of_birth" type="date" value="{{ old('date_of_birth') }}" max="{{ now()->subDay()->toDateString() }}" required>
                    @error('date_of_birth') <div class="error">{{ $message }}</div> @enderror
                </div>
            </div>

            <div class="actions">
                <button class="btn" type="submit">Register student</button>
                <a class="btn btn-secondary" href="{{ route('students.index') }}">View students</a>
            </div>
        </form>
    </section>
@endsection
