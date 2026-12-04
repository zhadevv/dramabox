import { describe, expect, it } from 'vitest';
import { createCipheriv, createDecipheriv, createHash, randomBytes } from 'node:crypto';
import { DramaboxWrapper } from '../../../src/providers/dramabox/wrapper/index.js';

const MASTER_KEY = Buffer.from('6eba09062155dcd2', 'utf8');

function encryptCbc(plain, key, iv = key) {
  const d = createCipheriv('aes-128-cbc', key, iv);
  d.setAutoPadding(true);
  return Buffer.concat([d.update(plain), d.final()]);
}

function decryptCbc(cipher, key, iv = key) {
  const d = createDecipheriv('aes-128-cbc', key, iv);
  d.setAutoPadding(true);
  return Buffer.concat([d.update(cipher), d.final()]);
}

function buildAliyunBlob(realKey) {
  const ClientRand = randomBytes(8).toString('hex');
  const ServerRand = randomBytes(24).toString('base64');
  const PlainText = realKey.toString('base64');

  const md5cr = createHash('md5').update(ClientRand).digest();
  const keyA = md5cr.slice(4, 12).toString('hex');
  const keyAbuf = Buffer.from(keyA, 'utf8');

  const srBytes = Buffer.from(ServerRand, 'base64');
  const encServerRand = encryptCbc(srBytes, keyAbuf);
  const srDec = decryptCbc(encServerRand, keyAbuf);

  const md5c = createHash('md5').update(ClientRand + srDec.toString('utf8')).digest();
  const keyB = md5c.slice(4, 12).toString('hex');
  const keyBbuf = Buffer.from(keyB, 'utf8');

  const encPlainText = encryptCbc(Buffer.from(PlainText, 'utf8'), keyBbuf, keyAbuf);

  const payload = JSON.stringify({
    ClientRand,
    ServerRand: encServerRand.toString('base64'),
    PlainText: encPlainText.toString('base64')
  });
  return encryptCbc(Buffer.from(payload), MASTER_KEY).toString('base64');
}

function buildMp4WithKeys(aliyunB64) {
  const name = 'PrivateKeyUri';
  const entrySize = Buffer.alloc(4);
  entrySize.writeUInt32BE(8 + name.length);
  const entry = Buffer.concat([
    entrySize,
    Buffer.alloc(4),
    Buffer.from(name)
  ]);
  const cnt = Buffer.alloc(4);
  cnt.writeUInt32BE(1);
  const keysBody = Buffer.concat([
    Buffer.alloc(4),
    cnt,
    entry
  ]);
  const keysSize = Buffer.alloc(4);
  keysSize.writeUInt32BE(8 + keysBody.length);
  const keysBox = Buffer.concat([
    keysSize,
    Buffer.from('keys'),
    keysBody
  ]);

  const dataBoxSize = Buffer.alloc(4);
  dataBoxSize.writeUInt32BE(16 + Buffer.byteLength(aliyunB64));
  const dataPayload = Buffer.concat([
    dataBoxSize,
    Buffer.from('data'),
    Buffer.alloc(4),
    Buffer.alloc(4),
    Buffer.from(aliyunB64)
  ]);
  const itemSize = Buffer.alloc(4);
  itemSize.writeUInt32BE(16 + dataPayload.length);
  const itemIdx = Buffer.alloc(4);
  itemIdx.writeUInt32BE(1);
  const ilstInner = Buffer.concat([itemSize, itemIdx, dataPayload]);
  const ilstSize = Buffer.alloc(4);
  ilstSize.writeUInt32BE(8 + ilstInner.length);

  return Buffer.concat([keysBox, ilstSize, Buffer.from('ilst'), ilstInner]);
}

describe('DramaboxWrapper decryptUrlVideo internals', () => {
  const wrapper = new DramaboxWrapper({ language: 'in' });

  it('derives the real AES key from an Aliyun blob', () => {
    const realKey = randomBytes(16);
    const blob = buildAliyunBlob(realKey);
    const derived = wrapper._deriveAESKey(blob);
    expect(derived.equals(realKey)).toBe(true);
  });

  it('extracts the Aliyun PrivateKeyUri from mp4 metadata', () => {
    const realKey = randomBytes(16);
    const blob = buildAliyunBlob(realKey);
    const mp4 = buildMp4WithKeys(blob);
    const extracted = wrapper._extractAliyunUri(mp4);
    expect(extracted).toBe(blob);
  });

  it('returns null when no PrivateKeyUri present', () => {
    const extracted = wrapper._extractAliyunUri(Buffer.from('just a plain binary blob without keys'));
    expect(extracted).toBeNull();
  });
});
