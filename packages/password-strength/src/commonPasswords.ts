/** Small embedded denylist of extremely common passwords (lowercase). */
export const COMMON_PASSWORDS: readonly string[] = [
  'password',
  'password1',
  'password123',
  '123456',
  '12345678',
  '123456789',
  '1234567890',
  'qwerty',
  'qwerty123',
  'abc123',
  'letmein',
  'welcome',
  'admin',
  'admin123',
  'iloveyou',
  'monkey',
  'dragon',
  'master',
  'login',
  'princess',
  'football',
  'baseball',
  'sunshine',
  'superman',
  'trustno1',
  'passw0rd',
  '111111',
  '000000',
  '654321',
  'asdfgh',
] as const;

export function isCommonPassword(
  password: string,
  extra: readonly string[] = [],
): boolean {
  const normalized = password.trim().toLowerCase();
  if (!normalized) {
    return false;
  }

  for (const item of COMMON_PASSWORDS) {
    if (item === normalized) {
      return true;
    }
  }

  for (const item of extra) {
    if (item.toLowerCase() === normalized) {
      return true;
    }
  }

  return false;
}
