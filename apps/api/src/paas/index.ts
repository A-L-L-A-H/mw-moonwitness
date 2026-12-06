import { coolifyDriver } from './coolify-driver.js';
import { cloudAgentDriver } from './cloud-agent-driver.js';
import { PaasDriverRegistry } from './driver.js';

export function createDefaultPaasDriverRegistry(): PaasDriverRegistry {
  return new PaasDriverRegistry().register(coolifyDriver).register(cloudAgentDriver);
}

export * from './config.js';
export * from './driver.js';
export * from './service.js';
export { coolifyDriver, redactSensitiveText } from './coolify-driver.js';
export { cloudAgentDriver } from './cloud-agent-driver.js';
