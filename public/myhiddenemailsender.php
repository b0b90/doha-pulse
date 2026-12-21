<?php
// DohaPulse private email sender. Password-protected, noindex, not linked anywhere.
// Sends plain-text mail as DohaPulse <hello@dohapulse.com> via PHP mail().
// Only the bcrypt password hash lives in this file; the password itself is held by Baber.

declare(strict_types=1);

const PASSWORD_HASH = '$2y$12$P0QspYOZeP7MIT0LY85Ga.YZEQ1tX71OjUMs77hVVZV3DY1D2kd6G';
const FROM_NAME = 'DohaPulse';
const FROM_EMAIL = 'hello@dohapulse.com';
const MAX_PER_HOUR = 50;
const SESSION_TIMEOUT = 3600; // 1 hour idle

header('X-Robots-Tag: noindex, nofollow', true);
header('Cache-Control: no-store, no-cache, must-revalidate', true);
header('X-Content-Type-Options: nosniff', true);
header('Referrer-Policy: no-referrer', true);

session_set_cookie_params([
    'lifetime' => 0,
    'path' => '/',
    'secure' => true,
    'httponly' => true,
    'samesite' => 'Strict',
]);
session_start();

function log_path(): string
{
    // Prefer outside the web root (parent of public_html). Fall back to the
    // web root, where .htaccess denies web access to the log filename.
    $outside = dirname(__DIR__) . '/dohapulse-mailer-log.txt';
    if (is_writable(dirname(__DIR__)) || file_exists($outside)) {
        return $outside;
    }
    return __DIR__ . '/dohapulse-mailer-log.txt';
}

function log_line(string $line): void
{
    @file_put_contents(log_path(), gmdate('Y-m-d H:i:s') . ' UTC ' . $line . PHP_EOL, FILE_APPEND | LOCK_EX);
}

function sends_last_hour(): int
{
    $path = log_path();
    if (!file_exists($path)) {
        return 0;
    }
    $cutoff = time() - 3600;
    $count = 0;
    foreach (file($path, FILE_IGNORE_NEW_LINES) ?: [] as $row) {
        if (strpos($row, ' SENT ') === false) {
            continue;
        }
        $ts = strtotime(substr($row, 0, 19) . ' UTC');
        if ($ts !== false && $ts >= $cutoff) {
            $count++;
        }
    }
    return $count;
}

function csrf_token(): string
{
    if (empty($_SESSION['csrf'])) {
        $_SESSION['csrf'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['csrf'];
}

function csrf_ok(): bool
{
    return isset($_POST['csrf'], $_SESSION['csrf'])
        && hash_equals($_SESSION['csrf'], (string) $_POST['csrf']);
}

function e(string $s): string
{
    return htmlspecialchars($s, ENT_QUOTES, 'UTF-8');
}

// Session idle timeout
if (!empty($_SESSION['authed']) && time() - (int) ($_SESSION['last_seen'] ?? 0) > SESSION_TIMEOUT) {
    $_SESSION = [];
    session_destroy();
    session_start();
}
if (!empty($_SESSION['authed'])) {
    $_SESSION['last_seen'] = time();
}

$notice = '';
$error = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $action = (string) ($_POST['action'] ?? '');

    if ($action === 'login') {
        // Simple login throttling per session
        $_SESSION['login_fails'] = (int) ($_SESSION['login_fails'] ?? 0);
        $_SESSION['login_lock_until'] = (int) ($_SESSION['login_lock_until'] ?? 0);
        if (time() < $_SESSION['login_lock_until']) {
            $error = 'Too many failed attempts. Wait a few minutes and try again.';
        } elseif (!csrf_ok()) {
            $error = 'Session expired. Reload the page and try again.';
        } elseif (password_verify((string) ($_POST['password'] ?? ''), PASSWORD_HASH)) {
            session_regenerate_id(true);
            $_SESSION['authed'] = true;
            $_SESSION['last_seen'] = time();
            $_SESSION['login_fails'] = 0;
            $_SESSION['csrf'] = bin2hex(random_bytes(32));
            log_line('LOGIN ok ip=' . ($_SERVER['REMOTE_ADDR'] ?? '?'));
        } else {
            $_SESSION['login_fails']++;
            if ($_SESSION['login_fails'] >= 5) {
                $_SESSION['login_lock_until'] = time() + 600;
                $_SESSION['login_fails'] = 0;
            }
            log_line('LOGIN fail ip=' . ($_SERVER['REMOTE_ADDR'] ?? '?'));
            $error = 'Wrong password.';
        }
    } elseif ($action === 'logout' && csrf_ok()) {
        $_SESSION = [];
        session_destroy();
        header('Location: ' . strtok($_SERVER['REQUEST_URI'], '?'));
        exit;
    } elseif ($action === 'send') {
        if (empty($_SESSION['authed'])) {
            $error = 'Not logged in.';
        } elseif (!csrf_ok()) {
            $error = 'Session expired. Reload the page and try again.';
        } else {
            $to = trim((string) ($_POST['to'] ?? ''));
            $subject = trim((string) ($_POST['subject'] ?? ''));
            $body = trim((string) ($_POST['body'] ?? ''));
            if (!filter_var($to, FILTER_VALIDATE_EMAIL)) {
                $error = 'Recipient email looks invalid.';
            } elseif ($subject === '' || preg_match('/[\r\n]/', $subject)) {
                $error = 'Subject is empty or invalid.';
            } elseif ($body === '') {
                $error = 'Body is empty.';
            } elseif (sends_last_hour() >= MAX_PER_HOUR) {
                $error = 'Rate limit reached: max ' . MAX_PER_HOUR . ' emails per hour.';
            } else {
                $headers = implode(PHP_EOL, [
                    'From: ' . FROM_NAME . ' <' . FROM_EMAIL . '>',
                    'Reply-To: ' . FROM_NAME . ' <' . FROM_EMAIL . '>',
                    'MIME-Version: 1.0',
                    'Content-Type: text/plain; charset=UTF-8',
                    'Content-Transfer-Encoding: 8bit',
                    'X-Mailer: DohaPulse Sender',
                ]);
                $encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
                $ok = mail($to, $encodedSubject, $body, $headers, '-f' . FROM_EMAIL);
                if ($ok) {
                    log_line('SENT to=' . $to . ' subject=' . $subject);
                    $notice = 'Sent to ' . $to . ' as ' . FROM_NAME . ' <' . FROM_EMAIL . '>.';
                } else {
                    log_line('FAILED to=' . $to . ' subject=' . $subject);
                    $error = 'mail() returned false. The server refused the message.';
                }
            }
        }
    }
}

$authed = !empty($_SESSION['authed']);
$remaining = max(0, MAX_PER_HOUR - sends_last_hour());
?>
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>DohaPulse Sender</title>
<style>
  body { font-family: system-ui, sans-serif; background: #2a0416; color: #fff5f8; margin: 0; padding: 24px; }
  main { max-width: 640px; margin: 0 auto; }
  h1 { font-size: 22px; }
  label { display: block; margin: 16px 0 6px; font-size: 14px; color: #f3c6d4; }
  input, textarea { width: 100%; box-sizing: border-box; padding: 12px; border-radius: 10px; border: 1px solid #7a2b4a; background: #3d0a21; color: #fff; font: inherit; }
  textarea { min-height: 260px; }
  button { margin-top: 20px; padding: 14px 28px; border: 0; border-radius: 999px; background: #fff; color: #5c0931; font-weight: 700; font-size: 16px; cursor: pointer; min-height: 48px; }
  .notice { background: #0d3b22; padding: 12px 16px; border-radius: 10px; }
  .error { background: #5c0d0d; padding: 12px 16px; border-radius: 10px; }
  .muted { color: #d9a7ba; font-size: 14px; }
</style>
</head>
<body>
<main>
<h1>DohaPulse email sender</h1>
<?php if ($notice !== ''): ?><p class="notice"><?php echo e($notice); ?></p><?php endif; ?>
<?php if ($error !== ''): ?><p class="error"><?php echo e($error); ?></p><?php endif; ?>

<?php if (!$authed): ?>
<form method="post" autocomplete="off">
  <input type="hidden" name="action" value="login">
  <input type="hidden" name="csrf" value="<?php echo e(csrf_token()); ?>">
  <label for="password">Password</label>
  <input type="password" id="password" name="password" required autofocus>
  <button type="submit">Log in</button>
</form>
<?php else: ?>
<p class="muted">Sending as <?php echo e(FROM_NAME . ' <' . FROM_EMAIL . '>'); ?>, plain text.
<?php echo $remaining; ?> of <?php echo MAX_PER_HOUR; ?> sends left this hour.</p>
<form method="post" autocomplete="off">
  <input type="hidden" name="action" value="send">
  <input type="hidden" name="csrf" value="<?php echo e(csrf_token()); ?>">
  <label for="to">To</label>
  <input type="email" id="to" name="to" required>
  <label for="subject">Subject</label>
  <input type="text" id="subject" name="subject" required maxlength="200">
  <label for="body">Body</label>
  <textarea id="body" name="body" required></textarea>
  <button type="submit">Send email</button>
</form>
<form method="post">
  <input type="hidden" name="action" value="logout">
  <input type="hidden" name="csrf" value="<?php echo e(csrf_token()); ?>">
  <button type="submit">Log out</button>
</form>
<?php endif; ?>
</main>
</body>
</html>
