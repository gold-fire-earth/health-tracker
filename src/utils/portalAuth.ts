/**
 * 门户统一身份（Wayne ID）登录态读取。
 * 本应用不实现注册/登录：只读取 id.wayne-apps.online 的会话 Cookie；
 * 未登录时整页跳转到门户登录页，登录后回到当前地址。
 */
export interface PortalIdentity {
  sub: string;
  preferred_username: string;
  name?: string;
  resident_no: number | null;
  role: string;
  tier: number;
  apartment?: { building: string; unit: string } | null;
}

export const ID_URL = 'https://id.wayne-apps.online';
const CACHE_KEY = 'portalIdentityV1';

export function cachedIdentity(): PortalIdentity | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    return raw ? (JSON.parse(raw) as PortalIdentity) : null;
  } catch {
    return null;
  }
}

function cacheIdentity(me: PortalIdentity | null) {
  try {
    if (me) localStorage.setItem(CACHE_KEY, JSON.stringify(me));
    else localStorage.removeItem(CACHE_KEY);
  } catch {
    /* 隐私模式或配额满：忽略缓存失败 */
  }
}

export function loginUrl(): string {
  return `${ID_URL}/login?next=${encodeURIComponent(location.href)}`;
}

/**
 * 返回 { identity, reachable }。
 * reachable=false 表示身份服务不可达（离线/被拦截），此时沿用缓存身份，不强制跳转。
 */
export async function fetchPortalIdentity(): Promise<{
  identity: PortalIdentity | null;
  reachable: boolean;
}> {
  try {
    const res = await fetch(`${ID_URL}/api/session`, {
      credentials: 'include',
      cache: 'no-store',
    });
    if (res.status === 401) {
      cacheIdentity(null);
      return { identity: null, reachable: true };
    }
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const me = (await res.json()) as PortalIdentity & { authenticated?: boolean };
    if (!me.authenticated) {
      cacheIdentity(null);
      return { identity: null, reachable: true };
    }
    cacheIdentity(me);
    return { identity: me, reachable: true };
  } catch {
    return { identity: cachedIdentity(), reachable: false };
  }
}
