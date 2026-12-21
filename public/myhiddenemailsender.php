<?php
// DohaPulse private email sender. Password-protected, noindex, not linked anywhere.
// Sends plain-text mail as DohaPulse <hello@dohapulse.com> via authenticated SMTP
// (Hostinger), so messages are DKIM-signed. No PHP mail() fallback: if SMTP is
// not configured or fails, the error is shown and nothing is sent.
// Only the bcrypt login password hash lives in this file. The SMTP mailbox
// password is entered by Baber in the browser and stored only in a config file
// outside the web root (fallback: web root, denied by .htaccess), never in git.

declare(strict_types=1);

const PASSWORD_HASH = '$2y$12$P0QspYOZeP7MIT0LY85Ga.YZEQ1tX71OjUMs77hVVZV3DY1D2kd6G';
const FROM_NAME = 'DohaPulse';
const FROM_EMAIL = 'hello@dohapulse.com';
const TEST_TO = 'babersheikh@outlook.com';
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

function protected_path(string $filename): string
{
    // Prefer outside the web root (parent of public_html). Fall back to the
    // web root, where .htaccess denies web access to these filenames.
    $outside = dirname(__DIR__) . '/' . $filename;
    if (is_writable(dirname(__DIR__)) || file_exists($outside)) {
        return $outside;
    }
    return __DIR__ . '/' . $filename;
}

function log_path(): string
{
    return protected_path('dohapulse-mailer-log.txt');
}

function smtp_config_path(): string
{
    return protected_path('dohapulse-smtp-config.json');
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

/** @return array{host:string,port:int,username:string,password:string} */
function load_smtp_config(): array
{
    $config = [
        'host' => 'smtp.hostinger.com',
        'port' => 465,
        'username' => FROM_EMAIL,
        'password' => '',
    ];
    $path = smtp_config_path();
    if (file_exists($path)) {
        $saved = json_decode((string) @file_get_contents($path), true);
        if (is_array($saved)) {
            if (!empty($saved['host'])) {
                $config['host'] = (string) $saved['host'];
            }
            if (!empty($saved['port'])) {
                $config['port'] = (int) $saved['port'];
            }
            if (!empty($saved['username'])) {
                $config['username'] = (string) $saved['username'];
            }
            if (isset($saved['password'])) {
                $config['password'] = (string) $saved['password'];
            }
        }
    }
    return $config;
}

function save_smtp_config(array $config): bool
{
    $path = smtp_config_path();
    $ok = @file_put_contents($path, json_encode($config), LOCK_EX) !== false;
    if ($ok) {
        @chmod($path, 0600);
    }
    return $ok;
}

/**
 * Send one plain-text email via authenticated SMTP.
 * Port 465 = implicit SSL, port 587 = STARTTLS. Returns true on success;
 * on failure returns false and sets $error (never contains the password).
 */
function smtp_send(string $to, string $subject, string $body, ?string &$error): bool
{
    $config = load_smtp_config();
    if ($config['password'] === '') {
        $error = 'SMTP is not configured yet. Save the mailbox password in SMTP settings below first. Nothing was sent.';
        return false;
    }
    $host = $config['host'];
    $port = $config['port'];
    $remote = ($port === 465 ? 'ssl://' : 'tcp://') . $host . ':' . $port;
    $context = stream_context_create([
        'ssl' => [
            'verify_peer' => true,
            'verify_peer_name' => true,
            'peer_name' => $host,
        ],
    ]);
    $fp = @stream_socket_client($remote, $errno, $errstr, 20, STREAM_CLIENT_CONNECT, $context);
    if ($fp === false) {
        $error = 'SMTP connect failed to ' . $host . ':' . $port . ' (' . $errstr . '). Nothing was sent.';
        return false;
    }
    stream_set_timeout($fp, 20);

    $read = static function () use ($fp): string {
        $data = '';
        while (($line = fgets($fp, 1024)) !== false) {
            $data .= $line;
            // Final line of a reply: "250 " (code + space), continuations are "250-"
            if (preg_match('/^\d{3} /', $line)) {
                break;
            }
        }
        return trim($data);
    };
    $cmd = static function (string $command) use ($fp, $read): string {
        fwrite($fp, $command . "\r\n");
        return $read();
    };
    $expect = static function (string $reply, string $code, string $step) use (&$error): bool {
        if (strpos($reply, $code) !== 0) {
            $error = 'SMTP ' . $step . ' failed: ' . $reply . '. Nothing was sent.';
            return false;
        }
        return true;
    };

    try {
        if (!$expect($read(), '220', 'greeting')) {
            return false;
        }
        if (!$expect($cmd('EHLO dohapulse.com'), '250', 'EHLO')) {
            return false;
        }
        if ($port === 587) {
            if (!$expect($cmd('STARTTLS'), '220', 'STARTTLS')) {
                return false;
            }
            if (!stream_socket_enable_crypto($fp, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) {
                $error = 'SMTP STARTTLS encryption failed. Nothing was sent.';
                return false;
            }
            if (!$expect($cmd('EHLO dohapulse.com'), '250', 'EHLO after STARTTLS')) {
                return false;
            }
        }
        if (!$expect($cmd('AUTH LOGIN'), '334', 'AUTH')) {
            return false;
        }
        if (!$expect($cmd(base64_encode($config['username'])), '334', 'AUTH username')) {
            return false;
        }
        if (!$expect($cmd(base64_encode($config['password'])), '235', 'AUTH password (check mailbox password)')) {
            return false;
        }
        if (!$expect($cmd('MAIL FROM:<' . FROM_EMAIL . '>'), '250', 'MAIL FROM')) {
            return false;
        }
        if (!$expect($cmd('RCPT TO:<' . $to . '>'), '250', 'RCPT TO')) {
            return false;
        }
        if (!$expect($cmd('DATA'), '354', 'DATA')) {
            return false;
        }
        $messageId = '<' . bin2hex(random_bytes(16)) . '@dohapulse.com>';
        $headers = implode("\r\n", [
            'Date: ' . gmdate('D, d M Y H:i:s') . ' +0000',
            'Message-ID: ' . $messageId,
            'From: ' . FROM_NAME . ' <' . FROM_EMAIL . '>',
            'Reply-To: ' . FROM_NAME . ' <' . FROM_EMAIL . '>',
            'To: <' . $to . '>',
            'Subject: =?UTF-8?B?' . base64_encode($subject) . '?=',
            'MIME-Version: 1.0',
            'Content-Type: text/plain; charset=UTF-8',
            'Content-Transfer-Encoding: base64',
            'X-Mailer: DohaPulse Sender',
        ]);
        $payload = $headers . "\r\n\r\n" . chunk_split(base64_encode($body)) . "\r\n.";
        if (!$expect($cmd($payload), '250', 'message delivery')) {
            return false;
        }
        $cmd('QUIT');
        return true;
    } finally {
        fclose($fp);
    }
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
    } elseif ($action === 'save_smtp') {
        if (empty($_SESSION['authed'])) {
            $error = 'Not logged in.';
        } elseif (!csrf_ok()) {
            $error = 'Session expired. Reload the page and try again.';
        } else {
            $current = load_smtp_config();
            $host = trim((string) ($_POST['smtp_host'] ?? ''));
            $port = (int) ($_POST['smtp_port'] ?? 465);
            $username = trim((string) ($_POST['smtp_username'] ?? ''));
            $password = (string) ($_POST['smtp_password'] ?? '');
            if ($host === '' || preg_match('/[\s\r\n]/', $host)) {
                $error = 'SMTP host looks invalid.';
            } elseif (!in_array($port, [465, 587], true)) {
                $error = 'SMTP port must be 465 (SSL) or 587 (STARTTLS).';
            } elseif (!filter_var($username, FILTER_VALIDATE_EMAIL)) {
                $error = 'SMTP username must be the mailbox email address.';
            } elseif ($password === '' && $current['password'] === '') {
                $error = 'Enter the mailbox password. It is stored only on the server, never shown again.';
            } else {
                $config = [
                    'host' => $host,
                    'port' => $port,
                    'username' => $username,
                    // Blank password field keeps the saved one.
                    'password' => $password !== '' ? $password : $current['password'],
                ];
                if (save_smtp_config($config)) {
                    log_line('SMTP settings saved host=' . $host . ' port=' . $port . ' user=' . $username);
                    $notice = 'SMTP settings saved. Now send the test email below.';
                } else {
                    $error = 'Could not write SMTP config on the server. Check folder permissions.';
                }
            }
        }
    } elseif ($action === 'send' || $action === 'test') {
        if (empty($_SESSION['authed'])) {
            $error = 'Not logged in.';
        } elseif (!csrf_ok()) {
            $error = 'Session expired. Reload the page and try again.';
        } else {
            if ($action === 'test') {
                $to = TEST_TO;
                $subject = 'DohaPulse sender test (SMTP)';
                $body = "Hi Baber,\n\nThis is a test from the DohaPulse email sender, now sending via authenticated SMTP as hello@dohapulse.com. It should arrive DKIM-signed with no Unverified sender warning.\n\nWarm regards,\nAyesha Hussain\nDohaPulse\nhello@dohapulse.com";
            } else {
                $to = trim((string) ($_POST['to'] ?? ''));
                $subject = trim((string) ($_POST['subject'] ?? ''));
                $body = trim((string) ($_POST['body'] ?? ''));
            }
            if (!filter_var($to, FILTER_VALIDATE_EMAIL)) {
                $error = 'Recipient email looks invalid.';
            } elseif ($subject === '' || preg_match('/[\r\n]/', $subject)) {
                $error = 'Subject is empty or invalid.';
            } elseif ($body === '') {
                $error = 'Body is empty.';
            } elseif (sends_last_hour() >= MAX_PER_HOUR) {
                $error = 'Rate limit reached: max ' . MAX_PER_HOUR . ' emails per hour.';
            } else {
                $smtpError = null;
                if (smtp_send($to, $subject, $body, $smtpError)) {
                    log_line('SENT to=' . $to . ' subject=' . $subject . ' via=smtp');
                    $notice = 'Sent to ' . $to . ' as ' . FROM_NAME . ' <' . FROM_EMAIL . '> via authenticated SMTP.';
                } else {
                    log_line('FAILED to=' . $to . ' subject=' . $subject . ' via=smtp error=' . (string) $smtpError);
                    $error = (string) $smtpError;
                }
            }
        }
    }
}

$authed = !empty($_SESSION['authed']);
$remaining = max(0, MAX_PER_HOUR - sends_last_hour());
$smtp = load_smtp_config();
$smtpConfigured = $smtp['password'] !== '';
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
  h2 { font-size: 18px; margin-top: 36px; }
  label { display: block; margin: 16px 0 6px; font-size: 14px; color: #f3c6d4; }
  input, textarea, select { width: 100%; box-sizing: border-box; padding: 12px; border-radius: 10px; border: 1px solid #7a2b4a; background: #3d0a21; color: #fff; font: inherit; }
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
<p class="muted">Sending as <?php echo e(FROM_NAME . ' <' . FROM_EMAIL . '>'); ?> via authenticated SMTP, plain text.
<?php echo $remaining; ?> of <?php echo MAX_PER_HOUR; ?> sends left this hour.</p>
<p class="muted">SMTP status: <?php echo $smtpConfigured
    ? 'configured (' . e($smtp['host']) . ':' . (int) $smtp['port'] . ', ' . e($smtp['username']) . ')'
    : 'NOT configured yet — save the mailbox password below before sending.'; ?></p>

<h2>SMTP settings</h2>
<form method="post" autocomplete="off">
  <input type="hidden" name="action" value="save_smtp">
  <input type="hidden" name="csrf" value="<?php echo e(csrf_token()); ?>">
  <label for="smtp_host">SMTP host</label>
  <input type="text" id="smtp_host" name="smtp_host" value="<?php echo e($smtp['host']); ?>" required>
  <label for="smtp_port">Port</label>
  <select id="smtp_port" name="smtp_port">
    <option value="465"<?php echo $smtp['port'] === 465 ? ' selected' : ''; ?>>465 (SSL)</option>
    <option value="587"<?php echo $smtp['port'] === 587 ? ' selected' : ''; ?>>587 (STARTTLS)</option>
  </select>
  <label for="smtp_username">Username (mailbox email)</label>
  <input type="email" id="smtp_username" name="smtp_username" value="<?php echo e($smtp['username']); ?>" required>
  <label for="smtp_password">Mailbox password</label>
  <input type="password" id="smtp_password" name="smtp_password" autocomplete="new-password"
         placeholder="<?php echo $smtpConfigured ? 'Saved — leave blank to keep it' : 'Enter hello@dohapulse.com mailbox password'; ?>">
  <p class="muted">Stored only on the server outside the web root, never shown again, never in git.</p>
  <button type="submit">Save SMTP settings</button>
</form>

<h2>Test</h2>
<form method="post">
  <input type="hidden" name="action" value="test">
  <input type="hidden" name="csrf" value="<?php echo e(csrf_token()); ?>">
  <button type="submit">Send test to <?php echo e(TEST_TO); ?></button>
</form>

<h2>Send email</h2>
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
