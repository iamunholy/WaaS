import { Test, TestingModule } from '@nestjs/testing';
import { ProvisioningService } from './provisioning.service';
import * as child_process from 'child_process';
import * as util from 'util';

// Mock child_process.exec so we don't actually run Docker during the test
jest.mock('child_process', () => ({
  exec: jest.fn((cmd, callback) => callback(null, { stdout: 'mock output', stderr: '' }))
}));

// We need to override the promisify behavior for our mocked exec
jest.mock('util', () => {
  const originalModule = jest.requireActual('util');
  return {
    ...originalModule,
    promisify: (fn) => fn
  };
});

describe('ProvisioningService End-to-End Flow', () => {
  let service: ProvisioningService;

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [ProvisioningService],
    }).compile();

    service = module.get<ProvisioningService>(ProvisioningService);
  });

  it('should provision a new WordPress site and configure routing', async () => {
    const customerEmail = 'test@example.com';
    const subdomain = 'joesdental';
    const businessName = 'Joes Dental Clinic';

    const result = await service.provisionNewSite(customerEmail, subdomain, businessName);

    expect(result.success).toBe(true);
    expect(result.wpAdminUrl).toBe('https://joesdental.mysites.com/wp-admin');
    expect(result.temporaryPassword).toBeDefined();

    const execMock = child_process.exec as jest.Mock;
    
    // We expect 5 distinct docker commands: Run, Install WP, Create Role, Create User, Apply Theme
    expect(execMock).toHaveBeenCalledTimes(5);

    const calls = execMock.mock.calls.map(call => call[0]); // get the command strings

    // 1. Verify Docker Run & Traefik Routing
    const dockerRunCmd = calls[0];
    expect(dockerRunCmd).toContain('docker run -d');
    expect(dockerRunCmd).toContain('--name wp_joesdental');
    expect(dockerRunCmd).toContain('traefik.enable=true');
    expect(dockerRunCmd).toContain('traefik.http.routers.wp_joesdental.rule=Host(`joesdental.mysites.localhost`)');

    // 2. Verify WP Installation
    const wpInstallCmd = calls[1];
    expect(wpInstallCmd).toContain('docker exec wp_joesdental wp core install');
    expect(wpInstallCmd).toContain('--url="https://joesdental.mysites.com"');
    expect(wpInstallCmd).toContain('--title="Joes Dental Clinic"');

    // 3. Verify Custom Role Creation (Restricted Editor)
    const roleCreateCmd = calls[2];
    expect(roleCreateCmd).toContain('wp role create waas_editor');
    expect(roleCreateCmd).toContain('--clone=editor');

    // 4. Verify User Account Creation
    const userCreateCmd = calls[3];
    expect(userCreateCmd).toContain('wp user create');
    expect(userCreateCmd).toContain('--role=waas_editor');

    // 5. Verify Theme Application
    const themeCmd = calls[4];
    expect(themeCmd).toContain('wp theme activate twentytwentyfour');
  });
});
