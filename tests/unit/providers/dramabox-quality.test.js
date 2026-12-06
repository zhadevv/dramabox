import { describe, expect, it } from 'vitest';
import { DramaboxWrapper } from '../../../src/providers/dramabox/wrapper/index.js';

const CDN = [
  {
    cdnId: 'cdn1',
    isDefault: 1,
    videoPathList: [
      { videoPath: 'https://x/720.mp4', quality: 720, isDefault: 0 },
      { videoPath: 'https://x/1080.mp4', quality: 1080, isDefault: 1 },
      { videoPath: 'https://x/480.mp4', quality: 480, isDefault: 0 }
    ]
  }
];

describe('DramaboxWrapper video quality', () => {
  const wrapper = new DramaboxWrapper({ language: 'in' });

  it('picks default quality when none requested', () => {
    const picked = wrapper._pickVideoPath(CDN);
    expect(picked.videoPath).toBe('https://x/1080.mp4');
    expect(picked.quality).toBe(1080);
  });

  it('picks requested quality', () => {
    const picked = wrapper._pickVideoPath(CDN, 720);
    expect(picked.videoPath).toBe('https://x/720.mp4');
    expect(picked.quality).toBe(720);
  });

  it('falls back to default when requested quality missing', () => {
    const picked = wrapper._pickVideoPath(CDN, 2160);
    expect(picked.videoPath).toBe('https://x/1080.mp4');
  });

  it('handles missing cdnList', () => {
    const picked = wrapper._pickVideoPath(undefined);
    expect(picked.videoPath).toBeUndefined();
  });

  it('normalizes qualities', () => {
    const quals = wrapper._normalizeQualities({ cdnList: CDN });
    expect(quals).toHaveLength(3);
    expect(quals.find((q) => q.quality === 1080).isDefault).toBe(true);
  });
});
