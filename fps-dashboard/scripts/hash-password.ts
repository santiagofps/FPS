/**
 * Hash a shared team password for TEAM_PASSWORD_HASH env var.
 *
 * Usage:  npm run hash-password -- "my shared password"
 */
import bcrypt from 'bcryptjs';

const pw = process.argv[2];
if (!pw) {
  console.error('Usage: npm run hash-password -- "<password>"');
  process.exit(1);
}

const hash = bcrypt.hashSync(pw, 10);
console.log(hash);
