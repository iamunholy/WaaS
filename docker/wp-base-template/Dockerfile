# We use the official WordPress apache image for simpler dynamic routing with Traefik
FROM wordpress:php8.3-apache

# Install WP-CLI (WordPress Command Line Interface)
# This is crucial for our automated provisioning service to install and configure WordPress without manual GUI interaction
RUN apt-get update && apt-get install -y less curl default-mysql-client \
    && curl -O https://raw.githubusercontent.com/wp-cli/builds/gh-pages/phar/wp-cli.phar \
    && chmod +x wp-cli.phar \
    && mv wp-cli.phar /usr/local/bin/wp

# Add a custom PHP config to increase upload limits and execution time for the WaaS platform
RUN echo "upload_max_filesize = 100M" >> /usr/local/etc/php/conf.d/waas.ini && \
    echo "post_max_size = 100M" >> /usr/local/etc/php/conf.d/waas.ini && \
    echo "memory_limit = 256M" >> /usr/local/etc/php/conf.d/waas.ini

# Expose port 80 for Apache
EXPOSE 80
