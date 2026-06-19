import { Injectable, Logger } from '@nestjs/common';
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

@Injectable()
export class ProvisioningService {
  private readonly logger = new Logger(ProvisioningService.name);

  /**
   * Automates the creation of a new WordPress site for a customer.
   * This is called by the billing service after a successful payment.
   */
  async provisionNewSite(customerEmail: string, subdomain: string, businessName: string) {
    this.logger.log(`Starting provisioning for ${subdomain}.mysites.com...`);

    const containerName = `wp_${subdomain}`;
    const dbName = `db_${subdomain}`;
    const dbPassword = this.generateRandomPassword();

    try {
      // Step 1: Create a new isolated database on the shared MySQL server
      // In a real scenario, you'd use a database library to connect to the central MySQL server and execute 'CREATE DATABASE'
      await this.createDatabase(dbName, dbPassword);

      // Step 2: Spin up the Docker container for the customer
      // We attach Traefik labels so the proxy automatically discovers this new site
      // and routes traffic for `subdomain.mysites.localhost` to it without reloading.
      this.logger.log('Spinning up Docker container with Traefik labels...');
      const dockerRunCmd = `
        docker run -d \
        --name ${containerName} \
        --network waas_network \
        --label "traefik.enable=true" \
        --label "traefik.http.routers.${containerName}.rule=Host(\`${subdomain}.mysites.localhost\`)" \
        --label "traefik.http.services.${containerName}.loadbalancer.server.port=80" \
        -e WORDPRESS_DB_HOST=mysql_host \
        -e WORDPRESS_DB_NAME=${dbName} \
        -e WORDPRESS_DB_USER=root \
        -e WORDPRESS_DB_PASSWORD=${dbPassword} \
        waas-wp-base:latest
      `;
      await execAsync(dockerRunCmd);

      // Give the container a few seconds to initialize
      await new Promise((resolve) => setTimeout(resolve, 5000));

      // Step 3: Install WordPress via WP-CLI inside the container
      this.logger.log('Installing WordPress via WP-CLI...');
      const wpAdminPassword = this.generateRandomPassword();
      const wpInstallCmd = `
        docker exec ${containerName} wp core install \
        --url="https://${subdomain}.mysites.com" \
        --title="${businessName}" \
        --admin_user="waas_admin" \
        --admin_password="${wpAdminPassword}" \
        --admin_email="${customerEmail}" \
        --skip-email \
        --allow-root
      `;
      await execAsync(wpInstallCmd);

      // Step 4: Configure the "WaaS Editor" role for the customer
      // This hides complex menus and prevents them from breaking the site
      this.logger.log('Setting up restricted customer role...');
      await this.setupWaaSRole(containerName, customerEmail);

      // Step 5: Install niche template (e.g., Dental Clinic)
      // This would involve installing the theme and restoring a database dump or using Gutenberg block patterns
      this.logger.log('Applying template...');
      await execAsync(`docker exec ${containerName} wp theme activate twentytwentyfour --allow-root`);

      this.logger.log(`Provisioning completed successfully for ${subdomain}!`);
      
      return {
        success: true,
        wpAdminUrl: `https://${subdomain}.mysites.com/wp-admin`,
        temporaryPassword: wpAdminPassword, // We would normally email this via Resend/SendGrid instead of returning it
      };

    } catch (error) {
      this.logger.error(`Provisioning failed: ${error.message}`);
      // Implement rollback logic here (e.g., delete container, delete DB)
      throw error;
    }
  }

  private generateRandomPassword(): string {
    return Math.random().toString(36).slice(-10) + Math.random().toString(36).slice(-10);
  }

  private async createDatabase(dbName: string, dbPassword: string) {
    // Mock implementation
    this.logger.log(`Created database ${dbName}`);
  }

  private async setupWaaSRole(containerName: string, customerEmail: string) {
    // We create a new role 'waas_editor' based on the 'editor' role, but we might remove some capabilities
    const createRoleCmd = `docker exec ${containerName} wp role create waas_editor "WaaS Editor" --clone=editor --allow-root`;
    await execAsync(createRoleCmd);
    
    // Create the customer user account and assign them the 'waas_editor' role
    const createUserPassword = this.generateRandomPassword();
    const createUserCmd = `docker exec ${containerName} wp user create customer_${Date.now()} ${customerEmail} --role=waas_editor --user_pass=${createUserPassword} --allow-root`;
    await execAsync(createUserCmd);
  }
}
