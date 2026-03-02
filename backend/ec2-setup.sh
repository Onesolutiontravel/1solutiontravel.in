#!/bin/bash
# ==================================================
# EC2 First-Time Setup Script — 1solutiontravel.com
# ==================================================
# Run as: sudo bash ec2-setup.sh
#
# Prerequisites:
#   - Ubuntu 22.04+ / Amazon Linux 2023
#   - DNS A record pointing to this server's IP
#   - EC2 Security Group: ports 22, 80, 443 open
# ==================================================

set -euo pipefail

DOMAIN="1solutiontravel.com"
DEPLOY_DIR="/opt/1solutiontravel"
DOCKER_HUB_USER="onesolutiontravel"

echo "============================================"
echo " 1solutiontravel.com — EC2 Setup"
echo "============================================"

# --- 1. System update ---
echo "[1/7] Updating system packages..."
apt-get update -y && apt-get upgrade -y

# --- 2. Install Docker ---
echo "[2/7] Installing Docker..."
if ! command -v docker &> /dev/null; then
    curl -fsSL https://get.docker.com | sh
    systemctl enable docker
    systemctl start docker
    # Add current user to docker group
    usermod -aG docker $SUDO_USER || usermod -aG docker ubuntu
    echo "Docker installed successfully."
else
    echo "Docker already installed, skipping."
fi

# --- 3. Install Docker Compose plugin ---
echo "[3/7] Verifying Docker Compose..."
if ! docker compose version &> /dev/null; then
    apt-get install -y docker-compose-plugin
fi
docker compose version

# --- 4. Install Certbot ---
echo "[4/7] Installing Certbot for SSL..."
if ! command -v certbot &> /dev/null; then
    apt-get install -y certbot
fi

# --- 5. Obtain SSL certificate ---
echo "[5/7] Obtaining SSL certificate for ${DOMAIN}..."
if [ ! -d "/etc/letsencrypt/live/${DOMAIN}" ]; then
    echo "Make sure port 80 is open and DNS points to this server."
    echo "Press Enter to continue or Ctrl+C to abort..."
    read -r
    certbot certonly --standalone \
        -d ${DOMAIN} \
        -d www.${DOMAIN} \
        --non-interactive \
        --agree-tos \
        --email admin@${DOMAIN}
    echo "SSL certificate obtained."
else
    echo "SSL certificate already exists, skipping."
fi

# --- 6. Create deployment directory ---
echo "[6/7] Setting up deployment directory..."
mkdir -p ${DEPLOY_DIR}/nginx
echo "Deployment directory: ${DEPLOY_DIR}"

# --- 7. Setup auto-renewal cron ---
echo "[7/7] Setting up SSL auto-renewal..."
CRON_JOB="0 3 * * * certbot renew --quiet && docker compose -f ${DEPLOY_DIR}/docker-compose.yml restart nginx"
(crontab -l 2>/dev/null | grep -v "certbot renew" ; echo "${CRON_JOB}") | crontab -
echo "SSL auto-renewal cron job added."

# Create certbot webroot directory
mkdir -p /var/www/certbot

echo ""
echo "============================================"
echo " Setup Complete!"
echo "============================================"
echo ""
echo " Next steps:"
echo ""
echo " 1. Login to Docker Hub:"
echo "    docker login -u ${DOCKER_HUB_USER}"
echo ""
echo " 2. Copy deployment files to ${DEPLOY_DIR}/:"
echo "    - docker-compose.yml"
echo "    - nginx/nginx.conf"
echo "    - .env  (with PRODUCTION secrets)"
echo ""
echo " 3. Create .env file:"
echo "    nano ${DEPLOY_DIR}/.env"
echo "    (use .env.production.template as reference)"
echo ""
echo " 4. Start services:"
echo "    cd ${DEPLOY_DIR}"
echo "    docker compose pull"
echo "    docker compose up -d"
echo ""
echo " 5. Verify:"
echo "    curl https://${DOMAIN}/api/health"
echo "    docker compose logs -f"
echo ""
echo "============================================"
