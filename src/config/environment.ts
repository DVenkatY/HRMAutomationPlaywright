/**
 * Typed environment values used to connect tests to an OrangeHRM environment.
 * Values can be supplied through process environment variables or a local .env file.
 */
export interface HRMEnvironment {
  baseURL: string;
  username: string;
  password: string;
}

/**
 * Resolved HRM environment configuration.
 * Environment variables override demo defaults; values can come from .env or CI variables.
 */
export const hrmEnvironment: HRMEnvironment = {
  baseURL: process.env.HRM_BASE_URL ?? 'https://opensource-demo.orangehrmlive.com',
  username: process.env.HRM_USERNAME ?? 'Admin',
  password: process.env.HRM_PASSWORD ?? 'admin123',
};
