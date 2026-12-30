<?php $__env->startSection('title', 'Registered Students'); ?>

<?php $__env->startSection('content'); ?>
    <h1 class="page-heading">Registered students</h1>
    <p class="subheading">Student records saved in your local SQLite database.</p>

    <?php if(session('success')): ?>
        <div class="alert" role="status"><?php echo e(session('success')); ?></div>
    <?php endif; ?>

    <section class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:18px;flex-wrap:wrap">
            <strong><?php echo e($students->total()); ?> student record(s)</strong>
            <a class="btn" href="<?php echo e(route('students.create')); ?>">+ Add student</a>
        </div>

        <div class="table-wrap">
            <table>
                <thead>
                    <tr>
                        <th>ID</th><th>Name</th><th>Email</th><th>Phone</th><th>Course</th><th>Gender</th><th>Date of birth</th>
                    </tr>
                </thead>
                <tbody>
                    <?php $__empty_1 = true; $__currentLoopData = $students; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $student): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); $__empty_1 = false; ?>
                        <tr>
                            <td><?php echo e($student->id); ?></td>
                            <td><?php echo e($student->name); ?></td>
                            <td><?php echo e($student->email); ?></td>
                            <td><?php echo e($student->phone); ?></td>
                            <td><?php echo e($student->course); ?></td>
                            <td><?php echo e($student->gender); ?></td>
                            <td><?php echo e($student->date_of_birth->format('d M Y')); ?></td>
                        </tr>
                    <?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); if ($__empty_1): ?>
                        <tr><td class="empty" colspan="7">No students registered yet. Add the first student to get started.</td></tr>
                    <?php endif; ?>
                </tbody>
            </table>
        </div>

        <div class="pagination"><?php echo e($students->links()); ?></div>
    </section>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('layouts.app', array_diff_key(get_defined_vars(), ['__data' => 1, '__path' => 1]))->render(); ?><?php /**PATH C:\Users\hp\Desktop\laravel-student-registration\resources\views/students/index.blade.php ENDPATH**/ ?>