================================================================================
HOSTINGER DEPLOYMENT & FTP CREDENTIAL GUIDE
Website: Overseas Travel Assistance Nepal
Govt. of India Regd: 10ICYPM6628G1Z4
Email: overseastourandtravels70@gmail.com
WhatsApp: +91 9157655752 (India) | +977 9812117278 (Nepal)
================================================================================

PART 1: HOW TO CREATE YOUR FTP USERNAME & FTP PASSWORD (HOSTINGER)
--------------------------------------------------------------------------------
Note: FTP accounts are created inside your hosting provider's dashboard — they
cannot be created externally. Follow these steps inside Hostinger hPanel:

1. Log in to https://hpanel.hostinger.com/
2. Click "Websites" -> "Manage" on your domain.
3. In the left sidebar, go to: Files -> FTP Accounts.
4. Under "Create a New FTP Account":
   - Directory: Leave as public_html (or the target folder)
   - Username: Enter a username (e.g., admin — Hostinger prefixes it like u123456789.admin)
   - Password: Enter a strong password (min 8 characters, uppercase + number + symbol)
5. Click "Create".
6. Copy your connection details shown at the top of the FTP Accounts page:
   - FTP Host / IP: Shown in hPanel (e.g. ftp.yourdomain.com or server IP)
   - FTP Port: 21
   - FTP Username: u123456789.yourname
   - FTP Password: (The password you just created)

(If you are using InfinityFree instead:
  - Go to https://dash.infinityfree.com/ -> Click your account -> "FTP Details"
  - Host: ftpupload.net | Port: 21 | Username: epiz_XXXXXXX | Remote folder: /htdocs)

--------------------------------------------------------------------------------
PART 2: WHAT FILES ARE IN hostinger/public_html/
--------------------------------------------------------------------------------
All production website files are ready inside hostinger/public_html/:
  - index.html      -> Compiled React SPA entry point
  - assets/         -> Compiled CSS & JS bundles
  - images/         -> High-resolution destination & brand images
  - .htaccess       -> Hostinger LiteSpeed/Apache HTTPS, caching & SPA routing
  - contact.php     -> Native PHP contact form processor (email + WhatsApp)
  - robots.txt      -> Search engine crawler directives
  - sitemap.xml     -> Search engine XML sitemap
  - standalone.html -> Optional single-file self-contained HTML backup

--------------------------------------------------------------------------------
PART 3: HOW TO UPLOAD TO HOSTINGER
--------------------------------------------------------------------------------
METHOD A: Hostinger Browser File Manager (No FTP software needed)
1. In Hostinger hPanel -> Files -> File Manager -> Open "public_html".
2. Delete the default "default.php" placeholder file if present.
3. Upload everything INSIDE hostinger/public_html/ directly into /public_html.

METHOD B: FileZilla FTP Client
1. Open FileZilla and enter your Hostinger FTP Host, FTP Username, FTP Password, Port 21.
2. On the right panel (Remote site), open /public_html.
3. On the left panel (Local site), open hostinger/public_html/.
4. Select all files (including .htaccess) and upload.

METHOD C: Automated Script (hostinger/ftp-deploy.sh)
  export FTP_HOST="your_ftp_host"
  export FTP_USER="u123456789.yourname"
  export FTP_PASSWORD="your_ftp_password"
  bash hostinger/ftp-deploy.sh
================================================================================
