# Putting the site live

You need hosting with **PHP 8.1 or newer**, **MySQL or MariaDB**, Apache or LiteSpeed (most cPanel and Hostinger plans), and a free SSL certificate switched on.

## First time

1. **Set the web address.** Copy `.env.example` to `.env.local` and put in your real address, such as `https://www.yourdomain.co.uk`.
2. **Build.** Run `npm run build`. It should end with "The out folder is ready".
3. **Create the database.** In your hosting panel, make a MySQL database and a user with full access to it. Write down the database name, user and password.
4. **Import the tables.** Open phpMyAdmin, choose that database, press **Import**, pick `database/detail_circuit.sql`, and run it once.
5. **Add the settings file.** Copy `database/detail-circuit-config.sample.php`, rename the copy `detail-circuit-config.php`, and fill it in. Upload it **one level above** `public_html`, beside that folder and not inside it. If your host does not allow that, put it in `public_html/api/`.
6. **Upload the site.** Upload everything **inside** `out` to `public_html`. Include the hidden `.htaccess` files. Uploading a zip and extracting it on the host is the easiest way.
7. **Create your admin account.** Open `https://yourdomain/admin/`, and use the `setup_key` from the settings file. The setup page closes for good after the first account.
8. **Fill in Contact details** in the admin panel, including the email that enquiries should go to.
9. **Send yourself a test enquiry** from the quote page. Check that it appears in the admin panel and arrives by email. If only the email is missing, create the `mail_from` mailbox on your domain and check your spam folder.

## Updating the site later

Run `npm run build` and upload the inside of `out` again, over the old files. **Never delete `public_html/uploads`:** the photos added in the admin panel are only there. The database and the settings file stay as they are. Do not import the SQL file again.

## Backups

Two things exist only on the host: the database (phpMyAdmin, Export) and the `uploads` folder.

## Good to know

- Price changes in the admin panel show to visitors straight away. The short descriptions and price data that Google reads are made during the build, from `src/content/services.js`. After a big price change, update that file too, then build and upload again.
- Lost password: another admin can remove and re-add the account. If there is no other admin, empty the `admins` table in phpMyAdmin, then open `/admin/` to set up again.
- Enquiries hold customers' personal details. Delete the ones you no longer need.
