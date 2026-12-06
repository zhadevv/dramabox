import { describe, expect, it } from 'vitest';
import { MeloloWrapper } from '../../../src/providers/melolo/index.js';
import { MELOLO_AID, MELOLO_VERSION_CODE, MELOLO_DEVICE_PROFILE, MELOLO_SUPPORTED_LANGUAGES, MELOLO_API_HOST } from '../../../src/providers/melolo/constants.js';

describe('MeloloWrapper', () => {
  const wrapper = new MeloloWrapper({ language: 'en' });

  it('uses default static profile', () => {
    expect(wrapper.host).toBe(MELOLO_API_HOST);
    expect(wrapper.profile.params.aid).toBe(MELOLO_AID);
    expect(wrapper.profile.params.version_code).toBe(MELOLO_VERSION_CODE);
    expect(wrapper.profile.params.language).toBe('en');
    expect(wrapper.profile.headers.cookie).toContain('install_id=');
    expect(wrapper.profile.headers['x-common-params-v2']).toContain('device_id=');
  });

  it('allows header override (BYOH)', () => {
    const custom = new MeloloWrapper({ headers: { cookie: 'install_id=custom', 'x-gorgon': 'g' } });
    expect(custom.profile.headers.cookie).toBe('install_id=custom');
    expect(custom.profile.headers['x-gorgon']).toBe('g');
    expect(custom.profile.headers.host).toBe(MELOLO_DEVICE_PROFILE.headers.host);
  });

  it('returns supported languages', async () => {
    const r = await wrapper.langList();
    expect(r.success).toBe(true);
    expect(r.data).toEqual(MELOLO_SUPPORTED_LANGUAGES);
    expect(r.data).toContain('en');
    expect(r.data).toContain('id');
  });

  it('builds url with profile params and extras', () => {
    const url = wrapper._url('/i18n_novel/search/page/v1/', { query: 'love', offset: 0, limit: 10 });
    const u = new URL(url);
    expect(u.searchParams.get('aid')).toBe(MELOLO_AID);
    expect(u.searchParams.get('query')).toBe('love');
    expect(u.searchParams.get('limit')).toBe('10');
    expect(url).toContain('/i18n_novel/search/page/v1/');
  });

  it('builds POST url without query pollution', () => {
    const url = wrapper._url('/novel/player/video_detail/v1/');
    expect(url).toContain('?');
    const u = new URL(url);
    expect(u.searchParams.get('aid')).toBe(MELOLO_AID);
  });
});
