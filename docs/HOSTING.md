# Putting the site live on Hostinger

`npm run build` makes a `hostinger` folder with everything to upload:

| File | Where it goes |
|---|---|
| `1-website.zip` | Inside `public_html`, then Extract. Website, admin panel and form handler |
| `2-database.sql` | Import once in phpMyAdmin |
| `detail-circuit-config.php` | Fill in, then upload one level **above** `public_html` |

You need a plan with **PHP 8.1 or newer** and **MySQL**. Other hosts with Apache or LiteSpeed, such as cPanel, work the same way. Menu names on Hostinger may differ slightly.

## Before you build

Copy `.env.example` to `.env.local`, put in your real address, such as `https://www.yourdomain.co.uk`, and run `npm run build`. Without it the site works, but it has no Google page links, sitemap or share picture.

## First time

1. **PHP and SSL.** In hPanel, open your website. Set **PHP Configuration** to 8.1 or newer, and install the free **SSL** certificate. The site always sends visitors to https, so it will not open without SSL.
2. **Create the database.** Go to **Databases, Management** and make a database and user. Hostinger adds a prefix, such as `u123456789_`. Write down the **full** database name, the full user name and the password.
3. **Import the tables.** Press **Enter phpMyAdmin** beside that database. Choose **Import**, pick `2-database.sql` and run it. You should see 9 tables.
4. **Fill in the settings file.** Open `detail-circuit-config.php` in a text editor. Put in the database name, user and password, and a `mail_from` address on your domain. Leave `db_host` as `localhost`. The `setup_key` is already made: you need it in step 7.
5. **Upload the site.** In **File Manager**, open `public_html`. Upload `1-website.zip` and choose **Extract**, into `public_html` itself. `index.html` must sit directly inside `public_html`, not in a folder within it. Then delete the zip.
6. **Upload the settings file** one level above, beside `public_html` and not inside it. If the admin panel then says it cannot connect, move the file to `public_html/api/`, where browsers are also blocked from it.
7. **Create your admin account.** Open `https://yourdomain/admin/` and use the `setup_key`. The setup page closes for good after the first account.
8. **Fill in Contact details** in the admin panel, including the email that enquiries should go to.
9. **Send yourself a test enquiry** from the quote page. Check that it appears in the admin panel and arrives by email. If only the email is missing, create the `mail_from` mailbox in Hostinger, and check your spam folder.

## Updating the site later

Run `npm run build`, upload the new `1-website.zip` to `public_html` and extract it over the old files. **Never delete `public_html/uploads`:** the photos added in the admin panel are only there. The database and settings file stay as they are. Do not import the SQL file again.

## Backups

Two things exist only on the host: the database (phpMyAdmin, Export) and the `uploads` folder.

## Good to know

- The admin panel changes services, prices, extras, website text, photos, questions, reviews and contact details. Only changes are stored in the database; the originals are in `src/content`.
- Services added in the admin panel appear in the menu, lists and quote form. Their page address is `/services/more/?service=name`, and they are not in the sitemap. For a full Google page, add the service in `src/content` and build again.
- Price changes in the admin panel show to visitors straight away. The short descriptions and price data that Google reads are made during the build, from `src/content/services.js`. After a big price change, update that file too, then build and upload again.
- Lost password: another admin can remove and re-add the account. If there is no other admin, empty the `admins` table in phpMyAdmin, then open `/admin/` to set up again.
- Enquiries hold customers' personal details. Delete the ones you no longer need.
- Never put the filled-in settings file on GitHub. Git already ignores it and the `hostinger` folder.
