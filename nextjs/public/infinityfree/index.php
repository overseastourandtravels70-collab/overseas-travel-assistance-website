<?php
/**
 * InfinityFree PHP Web Entry Point
 * Overseas Travel Assistance Nepal
 * 
 * This file guarantees your website goes live immediately on InfinityFree,
 * even if Apache prioritizes index.php over index.html.
 */

if (file_exists(__DIR__ . '/index.html')) {
    include __DIR__ . '/index.html';
    exit;
} else {
    echo '<!DOCTYPE html><html><head><title>Overseas Travel Assistance</title></head><body>';
    echo '<h1>Overseas Travel Assistance Nepal</h1>';
    echo '<p>Please ensure index.html is placed inside your /htdocs directory.</p>';
    echo '</body></html>';
}
?>
