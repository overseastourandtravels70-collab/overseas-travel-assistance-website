#!/usr/bin/env bash
# ==============================================================================
# Automated FTP Deployment Script (Hostinger / InfinityFree)
# Reads FTP credentials strictly from environment variables (never hardcoded).
#
# Usage:
#   export FTP_HOST="ftp.yourdomain.com"   # Hostinger IP/hostname (or ftpupload.net for InfinityFree)
#   export FTP_USER="your_ftp_username"    # Created in Hostinger hPanel -> FTP Accounts
#   export FTP_PASSWORD="your_ftp_password"
#   export FTP_REMOTE_DIR="/public_html"   # Use "/htdocs" for InfinityFree
#   bash hostinger/ftp-deploy.sh
# ==============================================================================

set -euo pipefail

FTP_HOST="${FTP_HOST:-}"
FTP_PORT="${FTP_PORT:-21}"
FTP_USER="${FTP_USER:-}"
FTP_PASSWORD="${FTP_PASSWORD:-}"
FTP_REMOTE_DIR="${FTP_REMOTE_DIR:-/public_html}"
SOURCE_DIR="${SOURCE_DIR:-hostinger/public_html}"

if [[ -z "$FTP_HOST" || -z "$FTP_USER" || -z "$FTP_PASSWORD" ]]; then
  echo "Error: FTP_HOST, FTP_USER, and FTP_PASSWORD environment variables are required."
  echo "Create your FTP username & password inside Hostinger hPanel -> Files -> FTP Accounts,"
  echo "then export them before running this script."
  exit 1
fi

if ! command -v lftp >/dev/null 2>&1; then
  echo "Error: 'lftp' is not installed. Install lftp or upload '${SOURCE_DIR}' via FileZilla or hPanel File Manager."
  exit 1
fi

echo "Deploying '${SOURCE_DIR}' to ftp://${FTP_HOST}:${FTP_PORT}${FTP_REMOTE_DIR} ..."

lftp -u "${FTP_USER}","${FTP_PASSWORD}" -p "${FTP_PORT}" "${FTP_HOST}" <<EOF
set ftp:ssl-allow true
set ssl:verify-certificate no
mirror -R --verbose --delete "${SOURCE_DIR}" "${FTP_REMOTE_DIR}"
bye
EOF

echo "Deployment complete."
