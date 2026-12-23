import {randomBytes} from 'node:crypto';
import {readFileSync, writeFileSync, existsSync} from 'node:fs';
if (existsSync('.env')) {
  console.log('Keeping your existing .env file.');
} else {
  const settings = readFileSync('.env.example','utf8')
    .replace(/^(JWT_SECRET|REFRESH_SECRET)=$/gm, (_, name) => name+'='+randomBytes(48).toString('hex'));
  writeFileSync('.env',settings,{flag:'wx',mode:0o600});
  console.log('Created .env for local MongoDB. Keep it private.');
}
