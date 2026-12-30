<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo $__env->yieldContent('title', 'Student Registration'); ?> | CampusDesk</title>
    <style>
        :root { color-scheme: light; --ink:#172033; --muted:#64748b; --blue:#3157d5; --line:#e2e8f0; }
        * { box-sizing: border-box; }
        body { margin:0; font-family:Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif; color:var(--ink); background:#f3f6fb; }
        .topbar { background:#172554; color:white; padding:17px 24px; }
        .topbar-inner { max-width:1050px; margin:auto; display:flex; align-items:center; justify-content:space-between; gap:16px; }
        .brand { font-weight:750; letter-spacing:.2px; font-size:18px; }
        .nav a { color:#dbeafe; text-decoration:none; margin-left:18px; font-size:14px; }
        main { max-width:1050px; margin:38px auto; padding:0 18px; }
        .page-heading { margin:0 0 7px; font-size:27px; letter-spacing:-.5px; }
        .subheading { margin:0 0 24px; color:var(--muted); }
        .card { background:white; border:1px solid var(--line); border-radius:16px; padding:26px; box-shadow:0 12px 35px rgba(15,23,42,.05); }
        .form-grid { display:grid; grid-template-columns:1fr 1fr; gap:18px; }
        .field label { display:block; font-weight:650; font-size:13px; margin-bottom:7px; }
        .field input,.field select { width:100%; padding:12px 13px; border:1px solid #cbd5e1; border-radius:9px; background:white; color:var(--ink); font:inherit; }
        .field input:focus,.field select:focus { outline:3px solid #dbeafe; border-color:var(--blue); }
        .full { grid-column:1/-1; }
        .btn { display:inline-block; border:0; border-radius:9px; padding:12px 17px; background:var(--blue); color:white; text-decoration:none; font-weight:650; cursor:pointer; font:inherit; }
        .btn-secondary { background:#e8eefc; color:#2443a8; }
        .actions { display:flex; align-items:center; gap:12px; margin-top:22px; }
        .error { color:#b91c1c; font-size:12px; margin-top:5px; }
        .alert { padding:13px 15px; border-radius:10px; margin-bottom:18px; background:#ecfdf5; color:#166534; border:1px solid #bbf7d0; }
        .table-wrap { overflow-x:auto; }
        table { width:100%; border-collapse:collapse; min-width:720px; }
        th,td { padding:13px 12px; border-bottom:1px solid var(--line); text-align:left; font-size:14px; }
        th { color:#475569; background:#f8fafc; font-size:12px; text-transform:uppercase; letter-spacing:.04em; }
        .empty { text-align:center; color:var(--muted); padding:34px; }
        .pagination { margin-top:18px; }
        footer { text-align:center; color:#94a3b8; font-size:12px; padding:22px; }
        @media(max-width:650px) { .form-grid { grid-template-columns:1fr; } .full { grid-column:auto; } main { margin-top:25px; } .card { padding:19px; } .nav a { margin-left:9px; } }
    </style>
</head>
<body>
<header class="topbar">
    <div class="topbar-inner">
        <div class="brand">CampusDesk</div>
        <nav class="nav">
            <a href="<?php echo e(route('students.create')); ?>">Register</a>
            <a href="<?php echo e(route('students.index')); ?>">Students</a>
        </nav>
    </div>
</header>
<main>
    <?php echo $__env->yieldContent('content'); ?>
</main>
<footer>CampusDesk · Laravel learning project</footer>
</body>
</html>
<?php /**PATH C:\Users\hp\Desktop\laravel-student-registration\resources\views/layouts/app.blade.php ENDPATH**/ ?>