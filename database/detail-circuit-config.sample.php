<?php
// Fill this in, rename it to detail-circuit-config.php, and put it on the host ONE LEVEL ABOVE
// public_html, where no browser can reach it. Never put the real file on GitHub.
return [
    'db_host' => 'localhost',
    'db_name' => 'your_database_name',
    'db_user' => 'your_database_user',
    'db_pass' => 'your_database_password',

    // Needed once, to create the first admin. Make up something long (16 characters or more).
    'setup_key' => '',

    // The address enquiry emails are sent from. Use a mailbox on your own domain.
    'mail_from' => 'enquiries@example.co.uk',
];
