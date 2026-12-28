<?php
// Load .env if available (local development). On Railway/cloud, env vars are injected directly.
$autoloadPath = __DIR__ . '/vendor/autoload.php';
if (file_exists($autoloadPath)) {
    require_once $autoloadPath;
    if (class_exists(Dotenv\Dotenv::class)) {
        Dotenv\Dotenv::createImmutable(__DIR__)->safeLoad();
    }
}

function env_value(string $key, ?string $default = null): ?string
{
    if (isset($_ENV[$key]) && $_ENV[$key] !== '') {
        return (string) $_ENV[$key];
    }
    $value = getenv($key);
    if ($value !== false && $value !== '') {
        return (string) $value;
    }
    return $default;
}

function get_db_connection(): mysqli
{
    static $conn = null;
    if ($conn instanceof mysqli) {
        return $conn;
    }

    mysqli_report(MYSQLI_REPORT_OFF);

    $mysqlUrl = env_value('MYSQL_URL') ?? env_value('DATABASE_URL');
    if ($mysqlUrl) {
        $parts = parse_url($mysqlUrl);
        $host = $parts['host'] ?? '127.0.0.1';
        $user = isset($parts['user']) ? urldecode($parts['user']) : 'root';
        $password = isset($parts['pass']) ? urldecode($parts['pass']) : '';
        $database = isset($parts['path']) ? ltrim($parts['path'], '/') : 'mycontactdb';
        $port = isset($parts['port']) ? (int) $parts['port'] : 3306;
    } else {
        $host = env_value('MYSQLHOST') ?? env_value('DB_HOST') ?? '127.0.0.1';
        $user = env_value('MYSQLUSER') ?? env_value('DB_USER') ?? 'root';
        $password = env_value('MYSQLPASSWORD') ?? env_value('DB_PASSWORD') ?? '';
        $database = env_value('MYSQLDATABASE') ?? env_value('DB_NAME') ?? 'mycontactdb';
        $port = (int) (env_value('MYSQLPORT') ?? env_value('DB_PORT') ?? '3306');
    }

    $conn = @new mysqli($host, $user, $password, $database, $port);
    if ($conn->connect_error) {
        error_log('Database connection failed: ' . $conn->connect_error);
        http_response_code(500);
        exit('Service temporarily unavailable.');
    }

    $conn->set_charset('utf8mb4');
    ensure_schema($conn);

    return $conn;
}

function ensure_schema(mysqli $conn): void
{
    $conn->query("
        CREATE TABLE IF NOT EXISTS contact_messages (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            email VARCHAR(255) NOT NULL,
            message TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    ");

    $conn->query("
        CREATE TABLE IF NOT EXISTS newsletter_emails (
            id INT AUTO_INCREMENT PRIMARY KEY,
            email VARCHAR(255) NOT NULL UNIQUE,
            status ENUM('active', 'blocked') NOT NULL DEFAULT 'active',
            subscribed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    ");
}
