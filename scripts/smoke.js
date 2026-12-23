// Use a disposable database. This test writes three accounts and sample records.
import { io } from 'socket.io-client';
import { randomBytes } from 'node:crypto';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { setTimeout as delay } from 'node:timers/promises';

const base = 'http://127.0.0.1:' + (process.env.PORT || 3001);
const clients = [];
async function api(path, body, account) {
  const response = await fetch(base+'/api'+path, {
    method: body ? 'POST':'GET',
    headers: {'Content-Type':'application/json', ...(account ? {Authorization:'Bearer '+account.tokens.accessToken}: {})},
    body: JSON.stringify(body), signal: AbortSignal.timeout(10000)
  });
  assert.ok(response.ok, path+' returned '+response.status);
  return response.json();
}
async function register() {
  const username='demo'+randomBytes(5).toString('hex');
  const account = await api('/auth/register', {username, email:username+'@example.com',
    password:randomBytes(16).toString('hex'),displayName:'Test account'});
  const socket=io(base,{auth:{token:account.tokens.accessToken},reconnection:false});
  clients.push(socket);
  await once(socket,'connect',{signal:AbortSignal.timeout(5000)});
  return account;
}
try {
  assert.equal((await api('/health')).status,'OK');
  const sender=await register();
  const recipient=await register();
  await register();
  const post=await api('/tweets',{text:'Local test post'},sender);
  assert.ok((await api('/tweets/public')).tweets.some(t=>t._id===post.tweet._id));
  const {conversation}=await api('/dm/conversations',{userId:recipient.user._id},sender);
  const received=[0,0,0];
  clients.forEach((socket,i)=>socket.on('dm_receive',()=>received[i]++));
  const delivery=once(clients[1],'dm_receive',{signal:AbortSignal.timeout(5000)});
  await api('/dm/messages',{conversationId:conversation._id,text:'Local test message'},sender);
  assert.equal((await delivery)[0].text,'Local test message');
  await delay(350);
  assert.deepEqual(received,[0,1,0]);
  console.log('Passed: health, registration, post, public feed, recipient-only DM event.');
} finally {
  clients.forEach(socket=>socket.disconnect());
}
