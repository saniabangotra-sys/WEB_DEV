@extends('layouts.app')

@section('title', 'Registered Students')

@section('content')
    <h1 class="page-heading">Registered students</h1>
    <p class="subheading">Student records saved in your local SQLite database.</p>

    @if (session('success'))
        <div class="alert" role="status">{{ session('success') }}</div>
    @endif

    <section class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:18px;flex-wrap:wrap">
            <strong>{{ $students->total() }} student record(s)</strong>
            <a class="btn" href="{{ route('students.create') }}">+ Add student</a>
        </div>

        <div class="table-wrap">
            <table>
                <thead>
                    <tr>
                        <th>ID</th><th>Name</th><th>Email</th><th>Phone</th><th>Course</th><th>Gender</th><th>Date of birth</th>
                    </tr>
                </thead>
                <tbody>
                    @forelse ($students as $student)
                        <tr>
                            <td>{{ $student->id }}</td>
                            <td>{{ $student->name }}</td>
                            <td>{{ $student->email }}</td>
                            <td>{{ $student->phone }}</td>
                            <td>{{ $student->course }}</td>
                            <td>{{ $student->gender }}</td>
                            <td>{{ $student->date_of_birth->format('d M Y') }}</td>
                        </tr>
                    @empty
                        <tr><td class="empty" colspan="7">No students registered yet. Add the first student to get started.</td></tr>
                    @endforelse
                </tbody>
            </table>
        </div>

        <div class="pagination">{{ $students->links() }}</div>
    </section>
@endsection
