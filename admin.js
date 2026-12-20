// ==========================================
// OILA APP - PROFIL, OBUNA VA ADMIN (admin.js)
// ==========================================

const ADMIN_TELEGRAM_IDS = ['8495733514'];
const ADMIN_REPLY_PREFIX = '__ADMIN_REPLY__:';
const ADMIN_INBOX_SEEN_KEY = 'baxt_admin_inbox_seen_ts';
const ADMIN_REPORTS_SEEN_KEY = 'baxt_admin_reports_seen_ts';
const USER_ADMIN_REPLY_SEEN_KEY = 'baxt_user_admin_reply_seen_ts';
const ADMIN_PAGE_SIZE = 20;

const OILA_LOGO_DATA_URI =
  'data:image/webp;base64,UklGRtIKAABXRUJQVlA4WAoAAAAQAAAAXwAAWQAAQUxQSK4EAAABoEVtmyFJ+v6IaKxt27Zt27Zt27Zt27atsa0dV0bE/10UOiOjr/bsRURMAP57KKa7A2DFdl+CjuXR7YoYaSIy7Sd84PAvjoPpPowDAHGmzmBZNpwHpruwgMy5wMwArBWImbaPFlPYezqRbsJiiZt/Hzd5xBfnLw7AQLADlWPWh0G3aNqw23g2nvTwBh1wnRZH1d5cCgbdogFWrrGIqho8yV4f9XjBOiwBWDFG8jNY+cXxjGysQUn2ByxcG+rFSV4GG04kla3GIv700A6mHbDzLrPErABsTiIzDmSh7Grk1cAWD/49UcOoz8+aGyYjh2NYsOtFOH6hD9h8xHEwko3FGxpKUH/7EAYfVVWDJ++FlUwEtgdjCVQysLkWvAk2mxmGUcugKlvVgtvBZjO8pK4G7dEpkklbH8YKMPBAuCwg+IahEvqVmDwcHqGvAjWuBJvJ0RXxvBYuC4MlCq1E5MBpjOQAg481VIGBh6MtC4f92SUtJ8ahc8PlIJh+CGNrypIjv58LTqoHh2voW+OHvhxG/r0rYKpnZU1qK6rjlx1ELUUnvfbu4zPCVM7J/gyteN6FtxnK0YmnHvLuwpCqWbzeUoyj5zW305dCJc9c/PHpTLWkHUvVVJtpwf2Bh8qiFjx0i4NhK2QsYN9hYGONkbfDuB6MJVFDWP1oMZWxFpjzpJ+obDHejnZsx8jSPS/fqhMVNQZY7qbhZGRD5eT111sJYvEafXlBX9vAVUMssNGzNTJENtXanUsCxs48mlpe5G/rwlRBgA3eIumVXXxjK2BRn0LVb25sBQTT3klqUHYxkPx0e+nDWB49L0dbOjEzfcEYWGaI5FPPawqNkzaGTWbwKmssO0QWypTKf5eDSWSxFwsmDEzs+YVJJeZnDSnSR64Kk8RiDSpzDroXXBKHi+izitwSNonBeww5aRw3KySFoHMQY06B58MipcESgZpR4DPWShKLLRmZsecpcEjqcAR9TpG/Gkl1RV5UXQkm0aOZeV4Ml8TgfYasIn+GJAF+YcyKyjVgEwimGZiZxvEbJpprPDUXrfO8Hg4JDZaM+TQMfBU2hcUaVGYaRtdF9muHJNmEMRc/qE7pF4dJsi1DLk0Dt4NNslM1tBxt4Hk6XJLtKqFM6Xl3og0YK8ABKQJfhE1gsHigpoqxz07UFK8nEbT30Ziq4MHTe2oJ2sDrY3AJ4HAba4kKfoAZh5XCEJWs8fg0Rhb8l4X3sbzI3+eUzr6MJUwlGQNHziGSAgYb9yfJUFbUl2aHdPQvIfDso7+rkT02gEFag5n3u/CMTd9iKInroh0zjaR2yfNBYLFN15sGgtQG9R9paVtLGxaqlRDZr1MAwCC9uDbX3p81H7SEwK3QjrWobF2j95Eboc1aQSUF037LhsH7EFVb2hYd2IehgWoM3ntlff89YFHh9hUOvffbUWweg2841W+HDpzvp3gforLp+F8eO26NaZHhrCvvce4D7/8xbDJb3RMdeI2Ni9E9P3/qioPXmxv1Ui0xzgkazzD/ihvvcsgJ5152zY033bICLA679JxTDt9ji9UWndWhsXVGkKEY55xBWrHOWUHeIsZY65oKAOvqrTEi+F9IVlA4IP4FAACQHACdASpgAFoAPl0kjkUjoiEZWw8wOAXEsgBn6lglxMJjZgJwFdtPzzPpK9AD9duso9BT9Tesy/bf9u/aX//+ac9pv+ex7vWg7XUlRyqu2aX5EvrL2Bv1d3zL9bmIuL7NQ9+jMzvTCxQS5y7CAv4ltqZLrBj5BnPjV7x/RZWmUS61rdt0C1L4E2as+JYf+7mHZxd4FA6dOONjGQN91wZwC40LROKQpeaSHfdENM0xL29ZPtCzt8nC9V1aBSINMXvFUYosz5zgpIM6fr/M6QrAvWCukPvUG+9X45lNdzCpKt9sSLBu7/waa/xBBGAA/v4G1Df6Su4D6qN1fDqmM1ly/dUEGM8uraDTg0Ebqs1NfVVusb3eHO8TP/+QX+GXabhiz01CVM2d/IoIOlHmC0Pb+Gb2SfLpU2KcOKxNJyTjijsV4UEWqBKtSfI9vQRVfOAjGjLfStCvTRu2MbyJzNG7wNwBL98XB2uL/9o/W582vtSlTIIDZ0JKfuuE6lRdD+v3cnxivA0eJ78vekVMiY4bkjBfn7zeYj6dZXkHK5vtPc5nPGSgV3jLezPD0mTZmx7+kINiqA3b/5Tu3NeiHQwCNx2NS2rU8GnZzcbycD3tfku2mG2t95t0PmiRnlbR3tZp+DG+9jL0fOsTwa9lRyobWG/C0007w+aSBx3n9529L/hJLPl54Cya1bnTcILbIfzZSziL41qZncWcVFeS8fiyxfp6rlbVTtc6GulhqyHn7NrY78ciCBNKQZEbGH33tFz3cKCXMunTJXcawy/tbfeuhPsPmULbyu90T4sTx06W9/2aFNpAS9g2XPqhh+GKrrZde1qBPf0h8W8x0zNTh+YuEzzOSzrOKaQigLpHKIv151e14YBBoH0eWRnVpKLOOTxW56C2yx/WuNu68kuvQ17Gckx0wM/KmdtIPtSLrHKGkPB76J9JAe//5ihBUJZcVIf+Vf3kD/Gpr73jVoZsAb/+Y2ZJmcqo/99gyhUJ22KrP091SXRHpDe/sJ+2SoC9Nl1FjT8JIyqCdKRMKj6SM3mhuvxgZjUg7swq6LwRGQ8pP/EyS0gnvjLA6WzkpxYAILh0kLqQrxBlPXYdXTUQml92RhL3KJ9Jn9qHCeGLfQkX9QdlI2L5FYuUOChh/6eeSd7wBjZkWqG6/ZllzW2dBQ3a2JzycytGROPxsjkFyTaY7ZkPUV8A7ywy5qT/6mBeWX+rDFAMZ1TGyhd8M4YOTs7V/JUHCZiewr6YZIN1Gp1Ygesd/pCOvUXfpnS+Tpiz5LCMD5Z7nS+0uKZd6L7ar81+Kv+FJJq33g2waqfYz2LD/fZXZT60Tuj3ABrPkBOVFkpQoY6n3oistk8kkGtN/y9nFFBWLHjwLeN2xanrpHNounFiWNs6EPcuzZ7nTWf/sp0COLYaPwKFOupLGTK6cpFx3JQu8/E4QSZl1YUZM7vqyTkItQV/QYSz3jhgcsArS8ViVxOEjFR2w2PjD/m9H77YGAnrJVe7P/8T/9A3+1gZrvsDozB8KkQJUH8nhh88yuiXRy/anJVyzYXTirHtzfWBOI3qn4+9WwqzYGtoleGVadACiGEp30qHRzY4Ud8VJl+8gGd1L0EXTDxxzkzf+rlJMU02DpAnbWWAZk3N65XEHBQ5t1KDXqWucAz/cO33BPimu7cIslvMmS+vSQvt0fqUEVxdAeptdsYZD5j+GQdnF/4Gz6Gl3kpcedxkOOB8IJF0rrri0rax4/wiuO11/vTLdellOGBYg/Mw/oZtt4U9y+SLxFCnoUmaHX0gcDE3y7fjyET4cWCoqd1BW39GOcyDaLcm71xBgXUurIqVePMOrHKgNSG5YITC1ETlRSzBtKKj/C3eLDqigfERYzAoRwc5fmVv72x1gcCSquBUE3kdw1MZMpR8wcYk4OZQD1Ba9VeH18alhUa7uMYzR64ZvmRNbrGOIlCzvZLDNwy8ln44sIFFiC+DhQAB93dJi5FBmx2x0pj0M3SB/2zBRqNM4sTIlYS6xv+l1LkZyXkZj84Ixia+FT/e40+gAAAAAAAA';

let _adminSearchTimer = null;
let _userAdminReplyTimer = null;
let _adminAlertTimer = null;
let _lastUserUnreadAdminCount = 0;
let _lastAdminUnreadReportCount = -1;
let _lastAdminUnreadInboxCount = -1;

let ADMIN_CACHE = {
  users: [],
  userMap: {},
  totalFilteredUsers: 0,
  page: 1,
  counts: { all: 0, online: 0, premium: 0, blocked: 0 },
  payments: [],
  feedbacks: [],
  adminMessages: [],
  reports: [],
  userBlocks: [],
  filter: 'all',
  query: '',
  section: 'users',
  previewObuna: false,
  userUnreadAdminReplies: 0
};

function adminToast(msg, isError, onClickFn) {
  if (!onClickFn && typeof window.showToast === 'function') {
    window.showToast(msg);
    return;
  }
  const old = document.getElementById('baxt-admin-toast');
  if (old) old.remove();
  const el = document.createElement('div');
  el.id = 'baxt-admin-toast';
  el.className = `fixed top-4 left-1/2 -translate-x-1/2 z-[99999] px-4 py-2.5 rounded-2xl text-xs font-extrabold text-white shadow-lg ${
    isError ? 'bg-rose-600' : 'bg-teal-700'
  } ${onClickFn ? 'cursor-pointer active:scale-95' : ''}`;
  el.textContent = msg;
  if (onClickFn) {
    el.onclick = () => {
      el.remove();
      onClickFn();
    };
  }
  document.body.appendChild(el);
  setTimeout(() => el.remove(), onClickFn ? 5000 : 2600);
}

function escapeAdminHtml(str) {
  return String(str || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function formatShortDate(val) {
  if (!val) return '';
  const d = new Date(val);
  if (isNaN(d.getTime())) return '';
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  return `${dd}.${mm}.${yyyy}`;
}

function getPremiumDateRange(u) {
  if (!u) return null;
  const endTs = u.premium_until ? new Date(u.premium_until).getTime() : NaN;
  const startRaw = u.premium_started_at || u.premium_start || null;
  let startTs = startRaw ? new Date(startRaw).getTime() : NaN;

  if (isNaN(startTs) && !isNaN(endTs)) {
    startTs = endTs - 30 * 24 * 60 * 60 * 1000;
  }

  return {
    start: !isNaN(startTs) ? formatShortDate(startTs) : '',
    end: !isNaN(endTs) ? formatShortDate(endTs) : ''
  };
}

function getUserDisplayId(u, fallbackId) {
  if (u && u.telegram_id) return String(u.telegram_id);
  const raw = (u && u.id) || fallbackId || '';
  return raw ? String(raw).slice(0, 8) : '-';
}

function getSettingKey(regex, fallback, excludeRegex) {
  const s = (typeof APP_STATE !== 'undefined' && APP_STATE.settings) || {};
  return (
    Object.keys(s).find(k => regex.test(k) && (!excludeRegex || !excludeRegex.test(k))) ||
    fallback
  );
}

function getFreeLimitValues() {
  const s = (typeof APP_STATE !== 'undefined' && APP_STATE.settings) || {};
  const swipeKey = getSettingKey(/free.*swipe|daily_swipes/i, 'free_daily_swipes', /premium/i);
  const superKey = getSettingKey(/free.*super/i, 'free_daily_superlikes', /premium/i);
  return {
    swipeKey,
    superKey,
    likes: Number(s[swipeKey] ?? 3),
    supers: Number(s[superKey] ?? 1)
  };
}

function getPremiumLimitValues() {
  const s = (typeof APP_STATE !== 'undefined' && APP_STATE.settings) || {};
  const swipeKey = getSettingKey(/premium.*swipe/i, 'premium_daily_swipes');
  const superKey = getSettingKey(/premium.*super/i, 'premium_daily_superlikes');
  return {
    swipeKey,
    superKey,
    likes: Number(s[swipeKey] ?? 30),
    supers: Number(s[superKey] ?? 3)
  };
}

function getAllInboxItems() {
  return [
    ...ADMIN_CACHE.adminMessages.map(m => ({ ...m, _src: 'admin_messages' })),
    ...ADMIN_CACHE.feedbacks.map(f => ({ ...f, _src: 'feedbacks' }))
  ];
}

function getUnreadInboxCount() {
  const seenTs = Number(localStorage.getItem(ADMIN_INBOX_SEEN_KEY) || 0);
  return getAllInboxItems().filter(item => {
    const raw = String(item.message || item.text || item.content || '');
    if (raw.startsWith(ADMIN_REPLY_PREFIX)) return false;
    const itemTs = item.created_at ? new Date(item.created_at).getTime() : 0;
    return itemTs > seenTs;
  }).length;
}

function markInboxAsSeen() {
  let maxTs = Date.now();
  getAllInboxItems().forEach(item => {
    const t = item.created_at ? new Date(item.created_at).getTime() : 0;
    if (t > maxTs) maxTs = t;
  });
  localStorage.setItem(ADMIN_INBOX_SEEN_KEY, String(maxTs));
  _lastAdminUnreadInboxCount = 0;
  syncAdminNavTab();
}

function getUnreadReportsCount() {
  const seenTs = Number(localStorage.getItem(ADMIN_REPORTS_SEEN_KEY) || 0);
  return ADMIN_CACHE.reports.filter(rep => {
    const repTs = rep.created_at ? new Date(rep.created_at).getTime() : 0;
    return repTs > seenTs;
  }).length;
}

function markReportsAsSeen() {
  let maxTs = Date.now();
  ADMIN_CACHE.reports.forEach(rep => {
    const t = rep.created_at ? new Date(rep.created_at).getTime() : 0;
    if (t > maxTs) maxTs = t;
  });
  localStorage.setItem(ADMIN_REPORTS_SEEN_KEY, String(maxTs));
  _lastAdminUnreadReportCount = 0;
  syncAdminNavTab();
}

function getAdminTotalUnreadCount() {
  return getUnreadInboxCount() + getUnreadReportsCount();
}

async function checkAdminNewAlerts() {
  if (typeof sb === 'undefined' || !isCurrentUserAdmin()) return;
  try {
    const [repRes, msgRes, fbRes] = await Promise.allSettled([
      sb.from('reports').select('id, created_at').order('created_at', { ascending: false }).limit(50),
      sb.from('admin_messages').select('id, message, created_at').order('created_at', { ascending: false }).limit(50),
      sb.from('feedbacks').select('id, created_at').order('created_at', { ascending: false }).limit(50)
    ]);

    const repRows = repRes.status === 'fulfilled' && Array.isArray(repRes.value.data) ? repRes.value.data : [];
    const msgRows = msgRes.status === 'fulfilled' && Array.isArray(msgRes.value.data) ? msgRes.value.data : [];
    const fbRows = fbRes.status === 'fulfilled' && Array.isArray(fbRes.value.data) ? fbRes.value.data : [];

    const repSeenTs = Number(localStorage.getItem(ADMIN_REPORTS_SEEN_KEY) || 0);
    const inboxSeenTs = Number(localStorage.getItem(ADMIN_INBOX_SEEN_KEY) || 0);

    const unreadRep = repRows.filter(r => (r.created_at ? new Date(r.created_at).getTime() : 0) > repSeenTs).length;
    const unreadMsg = msgRows.filter(m => {
      const raw = String(m.message || '');
      if (raw.startsWith(ADMIN_REPLY_PREFIX)) return false;
      return (m.created_at ? new Date(m.created_at).getTime() : 0) > inboxSeenTs;
    }).length;
    const unreadFb = fbRows.filter(f => (f.created_at ? new Date(f.created_at).getTime() : 0) > inboxSeenTs).length;
    const unreadInbox = unreadMsg + unreadFb;

    const isRu = typeof APP_STATE !== 'undefined' && APP_STATE.lang === 'ru';

    if (_lastAdminUnreadReportCount >= 0 && unreadRep > _lastAdminUnreadReportCount) {
      if (typeof playNotifSound === 'function') {
        playNotifSound('Oila Admin', isRu ? '🚨 Новая жалоба!' : '🚨 Yangi shikoyat keldi!');
      }
      adminToast(
        isRu ? '🚨 Поступила новая жалоба! Нажмите, чтобы открыть' : "🚨 Yangi shikoyat keldi! Ko'rish uchun bosing",
        true,
        () => {
          ADMIN_CACHE.section = 'reports';
          window.openAdminPanel();
        }
      );
      if (document.getElementById('admin-dashboard-body')) {
        loadAdminDashboardData(false);
      }
    } else if (_lastAdminUnreadInboxCount >= 0 && unreadInbox > _lastAdminUnreadInboxCount) {
      if (typeof playNotifSound === 'function') {
        playNotifSound('Oila Admin', isRu ? '📩 Новое сообщение админу!' : '📩 Adminga yangi xabar!');
      }
      adminToast(
        isRu ? '📩 Новое сообщение! Нажмите, чтобы открыть' : "📩 Adminga yangi xabar keldi! Ko'rish uchun bosing",
        false,
        () => {
          ADMIN_CACHE.section = 'inbox';
          window.openAdminPanel();
        }
      );
      if (document.getElementById('admin-dashboard-body')) {
        loadAdminDashboardData(false);
      }
    }

    _lastAdminUnreadReportCount = unreadRep;
    _lastAdminUnreadInboxCount = unreadInbox;
    syncAdminNavTab(unreadInbox + unreadRep);
  } catch (e) {}
}

function getCurrentUserLookupIds() {
  const p = typeof APP_STATE !== 'undefined' ? APP_STATE.profile : null;
  if (!p) return [];
  const arr = [];
  if (p.id) arr.push(String(p.id));
  if (p.telegram_id) arr.push(String(p.telegram_id));
  return Array.from(new Set(arr));
}

function syncUserProfileReplyBadge() {
  const cnt = ADMIN_CACHE.userUnreadAdminReplies || 0;
  const profBtn =
    document.querySelector('button[onclick*="switchTab(\'profile\')"]') ||
    document.querySelector('button[onclick*="switchTab(\\"profile\\")"]');

  if (profBtn) {
    profBtn.classList.add('relative');
    let badge = profBtn.querySelector('.baxt-user-admin-reply-badge');
    if (cnt > 0) {
      if (!badge) {
        badge = document.createElement('span');
        badge.className =
          'baxt-user-admin-reply-badge absolute -top-0.5 right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-600 text-white text-[10px] font-extrabold flex items-center justify-center shadow-sm border-2 border-white';
        profBtn.appendChild(badge);
      }
      badge.textContent = cnt;
    } else if (badge) {
      badge.remove();
    }
  }

  const rowBadge = document.getElementById('profile-admin-reply-badge');
  if (rowBadge) {
    rowBadge.textContent = cnt;
    rowBadge.classList.toggle('hidden', cnt === 0);
  }
}

async function checkUserUnreadAdminReplies() {
  if (typeof sb === 'undefined' || isCurrentUserAdmin()) return;
  const ids = getCurrentUserLookupIds();
  if (!ids.length) return;

  const { data: rows, error } = await sb
    .from('admin_messages')
    .select('id, message, created_at')
    .in('user_id', ids)
    .like('message', `${ADMIN_REPLY_PREFIX}%`)
    .order('created_at', { ascending: false })
    .limit(20);

  if (error || !Array.isArray(rows)) return;

  const seenKey = `${USER_ADMIN_REPLY_SEEN_KEY}_${APP_STATE.profile.id}`;
  const seenTs = Number(localStorage.getItem(seenKey) || 0);
  const unreadCount = rows.filter(r => {
    const t = r.created_at ? new Date(r.created_at).getTime() : 0;
    return t > seenTs;
  }).length;

  ADMIN_CACHE.userUnreadAdminReplies = unreadCount;
  syncUserProfileReplyBadge();

  if (unreadCount > _lastUserUnreadAdminCount) {
    const isRu = typeof APP_STATE !== 'undefined' && APP_STATE.lang === 'ru';
    if (typeof playNotifSound === 'function') {
      playNotifSound('Oila', isRu ? '🛡️ Новый ответ от админа!' : '🛡️ Admindan yangi javob!');
    }
    adminToast(
      isRu ? '🛡️ Новый ответ от админа! Нажмите, чтобы открыть' : "🛡️ Admindan javob keldi! Ko'rish uchun bosing",
      false,
      () => openAdminContactModal()
    );
  }
  _lastUserUnreadAdminCount = unreadCount;
}

function cacheUsersIntoMap(list) {
  (list || []).forEach(u => {
    if (u && u.id) ADMIN_CACHE.userMap[u.id] = u;
  });
}

async function ensureUsersInMap(ids) {
  const missing = Array.from(new Set((ids || []).filter(id => id && !ADMIN_CACHE.userMap[id])));
  if (!missing.length || typeof sb === 'undefined') return;
  const { data } = await sb.from('profiles').select('*').in('id', missing.slice(0, 100));
  cacheUsersIntoMap(data);
}

// ==========================================
// 0. ZAMONAVIY DIZAYN (Header, Pastki menyu, Limit qatorini yashirish)
// ==========================================

function injectBaxtDesignStyles() {
  let style = document.getElementById('baxt-design-styles');
  if (!style) {
    style = document.createElement('style');
    style.id = 'baxt-design-styles';
    document.head.appendChild(style);
  }
  style.textContent = `
    .baxt-brand-wrap {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .oila-logo-img {
      width: 48px;
      height: 45px;
      object-fit: contain;
      display: block;
      flex-shrink: 0;
      filter: drop-shadow(0 1px 2px rgba(15, 23, 42, 0.08));
    }
    .oila-ring-between {
      font-size: 1.25rem;
      line-height: 1;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      margin: 0 -1px;
      filter: drop-shadow(0 1px 2px rgba(15, 23, 42, 0.1));
    }
    .baxt-wordmark {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      font-size: 1.45rem;
      font-weight: 800;
      line-height: 1.05;
      letter-spacing: -0.03em;
      background: linear-gradient(120deg, #0d9488 0%, #0ea5a4 55%, #f43f5e 100%);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    }
    .baxt-tagline {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      font-size: 0.66rem;
      font-weight: 500;
      letter-spacing: 0.01em;
      color: #64748b;
      margin-top: 1px;
      line-height: 1;
    }
    .baxt-nav-icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 34px;
      height: 28px;
      border-radius: 12px;
      line-height: 1;
      transition: transform 0.18s ease, background-color 0.18s ease;
    }
    .baxt-nav-icon svg {
      width: 21px;
      height: 21px;
      stroke-width: 2;
    }
    .baxt-nav-icon[data-icon-key="discover"] {
      color: #0d9488;
      background: rgba(13, 148, 136, 0.11);
    }
    .baxt-nav-icon[data-icon-key="likes"] {
      color: #f43f5e;
      background: rgba(244, 63, 94, 0.11);
    }
    .baxt-nav-icon[data-icon-key="chat"] {
      color: #0ea5e9;
      background: rgba(14, 165, 233, 0.11);
    }
    .baxt-nav-icon[data-icon-key="profile"] {
      color: #8b5cf6;
      background: rgba(139, 92, 246, 0.11);
    }
    .baxt-nav-icon[data-icon-key="premium"] {
      color: #f59e0b;
      background: rgba(245, 158, 11, 0.13);
    }
    .baxt-nav-icon[data-icon-key="admin"] {
      color: #059669;
      background: rgba(5, 150, 105, 0.12);
    }
    button.baxt-nav-btn {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2px;
    }
    button.baxt-nav-btn:active .baxt-nav-icon {
      transform: scale(0.92);
    }
  `;
}

const BAXT_NAV_SVGS = {
  discover: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7-4.35-9.5-8.5C.9 8.8 2.4 5.5 6 5.2c1.9-.15 3.6.8 4.6 2.3L12 9.4l1.4-1.9c1-1.5 2.7-2.45 4.6-2.3 3.6.3 5.1 3.6 3.5 6.3C19 15.65 12 20 12 20z" fill="currentColor" fill-opacity="0.16"/><path d="M12 5V2.8"/><path d="M16.5 4.3l1.3-1.5"/><path d="M7.5 4.3L6.2 2.8"/></svg>`,
  likes: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="3.5" fill="currentColor" fill-opacity="0.12"/><path d="M2.5 7.2L12 13.4l9.5-6.2"/><path d="M12 10.6c-.8-1.1-2.5-1.1-2.5.4 0 1.2 2.5 2.7 2.5 2.7s2.5-1.5 2.5-2.7c0-1.5-1.7-1.5-2.5-.4z" fill="currentColor" stroke="none"/></svg>`,
  chat: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" fill="currentColor" fill-opacity="0.13"/><circle cx="9.2" cy="12" r="1.1" fill="currentColor" stroke="none"/><circle cx="12.5" cy="12" r="1.1" fill="currentColor" stroke="none"/><circle cx="15.8" cy="12" r="1.1" fill="currentColor" stroke="none"/></svg>`,
  profile: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4" fill="currentColor" fill-opacity="0.16"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0" fill="currentColor" fill-opacity="0.1"/></svg>`,
  premium: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17l2.2-10 4.6 4.2L12 5l2.2 6.2L18.8 7 21 17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="currentColor" fill-opacity="0.18"/><path d="M6 15.5h12"/></svg>`,
  admin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="currentColor" fill-opacity="0.16"/><path d="M9 12l2 2 4-4"/></svg>`
};

function getOilaBrandInnerHtml(taglineText) {
  return `
    <img src="${OILA_LOGO_DATA_URI}" alt="Oila" class="oila-logo-img" />
    <span class="oila-ring-between" aria-hidden="true">💍</span>
    <span style="display:flex;flex-direction:column;">
      <span class="baxt-wordmark">Oila</span>
      <span id="baxt-header-tagline" class="baxt-tagline">${taglineText}</span>
    </span>
  `;
}

function upgradeBaxtHeader() {
  injectBaxtDesignStyles();
  const isRu = typeof APP_STATE !== 'undefined' && APP_STATE.lang === 'ru';
  const taglineText = isRu ? 'Счастье и доверие' : 'Baxt va ishonch';

  const existingTag = document.getElementById('baxt-header-tagline');
  if (existingTag) {
    existingTag.textContent = taglineText;
    const styledParent = existingTag.closest('.baxt-brand-wrap');
    if (styledParent && (!styledParent.querySelector('.oila-logo-img') || !styledParent.querySelector('.oila-ring-between'))) {
      styledParent.innerHTML = getOilaBrandInnerHtml(taglineText);
    }
    return;
  }

  const header = document.querySelector('header');
  if (!header) return;

  const candidates = Array.from(header.querySelectorAll('div, a, span, h1'));
  const brandEl = candidates.find(el => {
    if (el.dataset.baxtStyled === '1') return false;
    const txt = (el.textContent || '').trim();
    return (txt.includes('Baxt') || txt.includes('Oila')) && el.children.length <= 3 && txt.length <= 20;
  });

  if (!brandEl) return;
  brandEl.dataset.baxtStyled = '1';
  brandEl.className = 'baxt-brand-wrap';
  brandEl.innerHTML = getOilaBrandInnerHtml(taglineText);
}

function upgradeBaxtBottomNav() {
  injectBaxtDesignStyles();
  const tabKeys = ['discover', 'likes', 'chat', 'profile', 'premium'];

  tabKeys.forEach(tab => {
    const btn =
      document.querySelector(`button[onclick*="switchTab('${tab}')"]`) ||
      document.querySelector(`button[onclick*="switchTab(\\"${tab}\\")"]`);
    if (!btn) return;

    btn.classList.add('baxt-nav-btn');

    if (tab === 'premium' && isCurrentUserAdmin()) {
      return;
    }

    const svgHtml = BAXT_NAV_SVGS[tab];
    if (!svgHtml) return;

    let iconSpan = btn.querySelector('.baxt-nav-icon');
    if (iconSpan) {
      if (iconSpan.dataset.iconKey !== tab) {
        iconSpan.dataset.iconKey = tab;
        iconSpan.innerHTML = svgHtml;
      }
      return;
    }

    const firstSpan = Array.from(btn.querySelectorAll('span')).find(s => {
      return !s.className.includes('absolute') && !s.className.includes('badge');
    });
    if (firstSpan) {
      firstSpan.className = 'baxt-nav-icon';
      firstSpan.dataset.iconKey = tab;
      firstSpan.innerHTML = svgHtml;
    }
  });
}

function hideTanishuvTopLimitBar() {
  const divs = document.querySelectorAll('div');
  for (let i = 0; i < divs.length; i++) {
    const el = divs[i];
    if (el.style.display === 'none') continue;
    const txt = (el.textContent || '').replace(/\s+/g, ' ').trim();
    if (!txt || txt.length > 90) continue;

    const isOldBanner =
      /o['‘’`]?zbekiston\s+bo['‘’`]?ylab|по\s+всему\s+узбекистану/i.test(txt) &&
      !/barcha\s+viloyat|все\s+области/i.test(txt);

    const isNewBaxtBanner =
      /oila\s+qurish\s+uchun\s+jiddiy\s+anketalar|серь[её]зные\s+анкеты\s+для\s+создания\s+семьи/i.test(txt);

    if (isOldBanner || isNewBaxtBanner) {
      el.style.display = 'none';
    }
  }
}

function formatAdminMarriageMeta(u, isRu) {
  const parts = [];
  if (u?.has_children === 'has') {
    parts.push(isRu ? '👶 Есть дети' : '👶 Farzandi bor');
  } else if (u?.has_children === 'none') {
    parts.push(isRu ? 'Без детей' : 'Farzandsiz');
  }
  if (u?.living_situation === 'separate') {
    parts.push(isRu ? '🏠 Отдельно' : '🏠 Alohida');
  } else if (u?.living_situation === 'with_parents') {
    parts.push(isRu ? '👨‍👩‍👧 С родителями' : '👨‍👩‍👧 Ota-ona bilan');
  }
  if (u?.family_intro) {
    parts.push(isRu ? '🤝 Через семью' : '🤝 Oila orqali');
  }
  return parts.join(' · ');
}

// ==========================================
// 1. PROFIL BO'LIMI (Barcha foydalanuvchilar uchun)
// ==========================================

window.renderProfileTab = function () {
  const isRu = typeof APP_STATE !== 'undefined' && APP_STATE.lang === 'ru';
  const p = typeof APP_STATE !== 'undefined' ? APP_STATE.profile : null;
  if (!p) return;

  const prem = typeof isUserPremium === 'function' ? isUserPremium(p) : false;
  const premDates = prem ? getPremiumDateRange(p) : null;
  const isAdm = isCurrentUserAdmin(p);
  const photo = p.photos?.[0] || 'https://placehold.co/150';
  const box = document.getElementById('profile-summary-card');
  if (!box) return;

  const s = (typeof APP_STATE !== 'undefined' && APP_STATE.settings) || {};
  const price = Number(s.premium_price_uzs || 45000);
  const freeLimits = getFreeLimitValues();
  const premLimits = getPremiumLimitValues();
  const maxLikes = prem ? premLimits.likes : freeLimits.likes;
  const maxSuper = prem ? premLimits.supers : freeLimits.supers;

  const usedLikes = Number(APP_STATE?.todaySwipes ?? APP_STATE?.dailySwipesUsed ?? p.daily_swipes_used ?? 0);
  const usedSuper = Number(APP_STATE?.todaySuperlikes ?? APP_STATE?.dailySuperUsed ?? p.daily_super_used ?? 0);
  const leftLikes = Math.max(0, maxLikes - usedLikes);
  const leftSuper = Math.max(0, maxSuper - usedSuper);
  const replyCnt = ADMIN_CACHE.userUnreadAdminReplies || 0;
  const marriageMeta = formatAdminMarriageMeta(p, isRu);

  box.innerHTML = `
    <div class="bg-white rounded-3xl p-4 border border-[#dbece4] shadow-sm space-y-4">
      <div class="flex items-start justify-between gap-2">
        <div class="flex items-center gap-3">
          <img src="${photo}" onclick="openLightbox(${JSON.stringify(p.photos || []).replace(/"/g, '&quot;')}, 0)"
            class="w-16 h-16 rounded-2xl object-cover border border-[#dbece4] cursor-pointer" />
          <div>
            <div class="font-extrabold text-base text-slate-900">
              ${p.first_name}, ${p.age} ${p.is_verified ? '<span title="Tasdiqlangan">✅</span>' : ''}
            </div>
            <div class="text-xs text-slate-500">📍 ${p.birth_region || '-'}</div>
            ${marriageMeta ? `<div class="text-[10px] font-semibold text-teal-800 mt-0.5">${marriageMeta}</div>` : ''}
            <div class="mt-1 flex flex-wrap gap-1">
              ${
                prem
                  ? `<span class="px-2 py-0.5 rounded-lg bg-amber-400 text-slate-950 text-[10px] font-extrabold">👑 PREMIUM</span>`
                  : `<span class="px-2 py-0.5 rounded-lg bg-slate-100 text-slate-600 text-[10px] font-bold">${isRu ? 'Бесплатный тариф' : 'Bepul tarif'}</span>`
              }
              ${
                p.is_verified
                  ? `<span class="px-2 py-0.5 rounded-lg bg-emerald-100 text-emerald-800 text-[10px] font-extrabold">✅ ${isRu ? 'Проверен' : 'Tasdiqlangan'}</span>`
                  : ''
              }
            </div>
          </div>
        </div>
        <div class="flex flex-col gap-1.5">
          <button onclick="openEditProfileForm(true)" class="px-3 py-1.5 rounded-xl bg-teal-50 text-teal-800 border border-teal-200 text-xs font-bold">${isRu ? '✏️ Редактировать' : '✏️ Tahrirlash'}</button>
          <button onclick="deleteMyAccount()" class="px-3 py-1.5 rounded-xl bg-rose-50 text-rose-600 border border-rose-200 text-xs font-bold">${isRu ? '🗑 Удалить' : "🗑 O'chirish"}</button>
        </div>
      </div>

      <div class="p-3 rounded-2xl bg-[#effaf5] border border-[#dbece4] space-y-2 text-xs">
        <div class="font-bold text-slate-700">
          ${
            prem
              ? (isRu ? 'Дневной лимит Premium предложений:' : "Kunlik Premium taklif jo'natish limiti:")
              : (isRu ? 'Дневной лимит бесплатных предложений:' : "Kunlik bepul taklif jo'natish limiti:")
          }
        </div>
        <div class="flex flex-wrap items-center gap-2 font-extrabold">
          <span class="px-2.5 py-1 rounded-lg bg-white border border-[#dbece4] text-teal-800">
            💍 ${leftLikes}/${maxLikes}
          </span>
          <span class="px-2.5 py-1 rounded-lg bg-white border border-[#dbece4] text-amber-700">
            ⭐ ${leftSuper} ${isRu ? 'особое предложение' : 'ta muhim taklif'}
          </span>
        </div>
      </div>

      <div onclick="switchTab('premium')" class="p-3 rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 flex items-center justify-between cursor-pointer">
        <div>
          <div class="text-xs font-extrabold text-amber-900">${isRu ? '👑 Premium подписка' : '👑 Premium obunasi'}</div>
          <div class="text-[11px] text-amber-700">${
            prem
              ? (isRu ? `Подписка активна · До ${premLimits.likes} предложений/день` : `Obuna faol · Kuniga ${premLimits.likes} ta taklif`)
              : `${price.toLocaleString()} ${isRu ? 'сум / мес' : "so'm / oy"}`
          }</div>
          ${
            premDates && (premDates.start || premDates.end)
              ? `<div class="text-[11px] font-bold text-amber-900 mt-0.5">📅 ${
                  premDates.start && premDates.end
                    ? (isRu ? `с ${premDates.start} по ${premDates.end}` : `${premDates.start} — ${premDates.end}`)
                    : (premDates.end ? (isRu ? `до ${premDates.end}` : `${premDates.end} gacha`) : '')
                }</div>`
              : ''
          }
        </div>
        <span class="text-xs font-bold text-amber-800">${isRu ? 'Открыть →' : 'Ochish →'}</span>
      </div>
    </div>

    <div class="bg-white rounded-3xl border border-[#dbece4] divide-y divide-[#dbece4] overflow-hidden shadow-sm">
      <button onclick="switchTab('likes')" class="w-full p-3.5 flex items-center justify-between text-left hover:bg-[#effaf5]">
        <span class="text-sm font-semibold">${isRu ? '💍 Кто отправил предложение' : '💍 Kim taklif yuborgani'}</span><span class="text-slate-400">›</span>
      </button>
      <button onclick="openProfileGuestsModal()" class="w-full p-3.5 flex items-center justify-between text-left hover:bg-[#effaf5]">
        <span class="text-sm font-semibold">${isRu ? '👀 Кто смотрел анкету (Гости)' : "👀 Kim anketani ko'rgani (Mehmonlar)"}</span><span class="text-slate-400">›</span>
      </button>
      <button onclick="openBlockedListModal()" class="w-full p-3.5 flex items-center justify-between text-left hover:bg-[#effaf5]">
        <span class="text-sm font-semibold">${isRu ? '🚫 Заблокированные' : '🚫 Bloklanganlar'}</span><span class="text-slate-400">›</span>
      </button>
      <button onclick="openFeedbackModal()" class="w-full p-3.5 flex items-center justify-between text-left hover:bg-[#effaf5]">
        <span class="text-sm font-semibold">${isRu ? '💬 Отзывы и предложения' : '💬 Fikr va takliflar'}</span><span class="text-slate-400">›</span>
      </button>
      <button onclick="openAdminContactModal()" class="w-full p-3.5 flex items-center justify-between text-left hover:bg-[#effaf5]">
        <span class="text-sm font-semibold">${isRu ? '📞 Связаться с админом' : "📞 Admin bilan bog'lanish"}</span>
        <span class="flex items-center gap-2">
          <span id="profile-admin-reply-badge" class="${replyCnt > 0 ? '' : 'hidden '}min-w-[20px] h-5 px-1.5 rounded-full bg-rose-600 text-white text-[11px] font-extrabold flex items-center justify-center">${replyCnt}</span>
          <span class="text-slate-400">›</span>
        </span>
      </button>
      ${
        isAdm
          ? `<button onclick="openAdminPanel()" class="w-full p-3.5 flex items-center justify-between text-left bg-teal-50/70 text-teal-900">
              <span class="text-sm font-extrabold">${isRu ? '🛡️ Админ-панель' : '🛡️ Admin Panel'}</span><span class="text-teal-700 font-bold">›</span>
            </button>`
          : ''
      }
    </div>
  `;

  syncUserProfileReplyBadge();
};

window.deleteMyAccount = async function () {
  const isRu = typeof APP_STATE !== 'undefined' && APP_STATE.lang === 'ru';
  const msg = isRu
    ? 'Вы действительно хотите удалить анкету навсегда? Это действие нельзя отменить.'
    : "Anketangizni butunlay o'chirmoqchimisiz? Bu amalni ortga qaytarib bo'lmaydi.";
  if (!confirm(msg)) return;
  await sb.from('profiles').delete().eq('id', APP_STATE.profile.id);
  localStorage.clear();
  location.reload();
};

window.openProfileGuestsModal = async function () {
  const isRu = typeof APP_STATE !== 'undefined' && APP_STATE.lang === 'ru';
  const prem = typeof isUserPremium === 'function' ? isUserPremium(APP_STATE.profile) : false;
  const { data: views } = await sb
    .from('profile_views')
    .select('viewer_id, viewed_at')
    .eq('viewed_id', APP_STATE.profile.id)
    .order('viewed_at', { ascending: false })
    .limit(30);

  const uniqueIds = Array.from(new Set((views || []).map(v => v.viewer_id)));
  if (!uniqueIds.length) {
    openGenericModal(
      isRu ? '👀 Гости' : '👀 Mehmonlar',
      `<p class="text-center text-slate-500 py-6">${isRu ? 'Пока гостей нет.' : 'Hozircha mehmonlar yo‘q.'}</p>`
    );
    return;
  }

  const { data: users } = await sb.from('profiles').select('*').in('id', uniqueIds);
  const html = (users || [])
    .map(u => {
      if (!prem) {
        return `
          <div class="p-3 rounded-2xl bg-[#effaf5] border border-[#dbece4] flex items-center justify-between gap-2">
            <div class="flex items-center gap-2.5">
              <img src="${u.photos?.[0] || ''}" class="w-11 h-11 rounded-full object-cover blur-lock" />
              <div><div class="font-bold text-xs">****, ${u.age}</div><div class="text-[11px] text-slate-500">${isRu ? 'Откроется с Premium' : 'Premium bilan ochiladi'}</div></div>
            </div>
            <button onclick="closeGenericModal(); switchTab('premium')" class="px-3 py-1.5 rounded-xl bg-amber-400 text-xs font-bold">Premium</button>
          </div>
        `;
      }
      return `
        <div class="p-3 rounded-2xl bg-[#effaf5] border border-[#dbece4] flex items-center justify-between gap-2">
          <div class="flex items-center gap-2.5 cursor-pointer" onclick='closeGenericModal(); openUserProfileModal("${u.id}")'>
            <img src="${u.photos?.[0] || ''}" class="w-11 h-11 rounded-full object-cover" />
            <div><div class="font-bold text-xs">${u.first_name}, ${u.age} ${u.is_verified ? '✅' : ''}</div><div class="text-[11px] text-slate-500">${u.birth_region || ''}</div></div>
          </div>
          <button onclick='closeGenericModal(); openChatWithId("${u.id}")' class="px-3 py-1.5 rounded-xl bg-teal-600 text-white text-xs font-bold">${isRu ? 'Написать' : 'Xabar'}</button>
        </div>
      `;
    })
    .join('');

  openGenericModal(isRu ? '👀 Кто смотрел анкету' : '👀 Anketangizni ko‘rganlar', html);
};

window.openBlockedListModal = async function () {
  const isRu = typeof APP_STATE !== 'undefined' && APP_STATE.lang === 'ru';
  const title = isRu ? '🚫 Заблокированные' : '🚫 Bloklanganlar';
  const { data: blocks } = await sb.from('blocks').select('blocked_id').eq('blocker_id', APP_STATE.profile.id);
  const ids = (blocks || []).map(b => b.blocked_id);
  if (!ids.length) {
    openGenericModal(
      title,
      `<p class="text-center text-slate-500 py-6">${isRu ? 'Заблокированных пользователей нет.' : 'Bloklangan foydalanuvchilar yo‘q.'}</p>`
    );
    return;
  }
  const { data: users } = await sb.from('profiles').select('*').in('id', ids);
  const html = (users || [])
    .map(
      u => `
    <div class="p-3 rounded-2xl bg-[#effaf5] border border-[#dbece4] flex items-center justify-between">
      <div class="font-bold text-sm">${u.first_name}, ${u.age}</div>
      <button onclick="unblockUser('${u.id}')" class="px-3 py-1.5 rounded-xl bg-teal-600 text-white text-xs font-bold">${isRu ? 'Разблокировать' : 'Blokdan chiqarish'}</button>
    </div>
  `
    )
    .join('');
  openGenericModal(title, html);
};

window.unblockUser = async function (targetId) {
  await sb.from('blocks').delete().eq('blocker_id', APP_STATE.profile.id).eq('blocked_id', targetId);
  openBlockedListModal();
};

window.openFeedbackModal = function () {
  const isRu = typeof APP_STATE !== 'undefined' && APP_STATE.lang === 'ru';
  openGenericModal(
    isRu ? '💬 Отзывы и предложения' : '💬 Fikr va takliflar',
    `
    <div class="space-y-3">
      <textarea id="feedback-text" rows="4" placeholder="${isRu ? 'Напишите предложение или проблему...' : 'Taklif yoki muammoni yozing...'}" class="w-full bg-[#effaf5] border border-[#dbece4] rounded-2xl p-3 text-sm outline-none"></textarea>
      <button onclick="submitFeedback()" class="w-full py-3 rounded-2xl bg-teal-600 text-white font-bold text-sm">${isRu ? 'Отправить' : 'Yuborish'}</button>
    </div>
  `
  );
};

window.submitFeedback = async function () {
  const txt = (document.getElementById('feedback-text')?.value || '').trim();
  if (!txt) return;
  const isRu = typeof APP_STATE !== 'undefined' && APP_STATE.lang === 'ru';
  const { error } = await sb.from('feedbacks').insert({
    user_id: APP_STATE.profile.id,
    message: txt
  });
  if (!error) {
    closeGenericModal();
    adminToast(isRu ? 'Спасибо за отзыв!' : 'Fikringiz uchun rahmat!');
  } else {
    adminToast(error.message, true);
  }
};

window.openAdminContactModal = async function () {
  const isRu = typeof APP_STATE !== 'undefined' && APP_STATE.lang === 'ru';
  const s = (typeof APP_STATE !== 'undefined' && APP_STATE.settings) || {};
  const phoneKey = getSettingKey(/phone|telefon|raqam/i, 'admin_phone', /telegram/i);
  const tgKey = getSettingKey(/telegram|tg/i, 'admin_telegram');
  const phone = s[phoneKey] || '';
  const tg = s[tgKey] || '';
  const tgLink = tg ? `https://t.me/${tg.replace(/^@/, '')}` : '';

  let historyHtml = '';
  const ids = getCurrentUserLookupIds();
  if (ids.length && typeof sb !== 'undefined') {
    const { data: rows } = await sb
      .from('admin_messages')
      .select('*')
      .in('user_id', ids)
      .order('created_at', { ascending: true })
      .limit(50);

    if (rows && rows.length) {
      let maxTs = Date.now();
      rows.forEach(r => {
        const t = r.created_at ? new Date(r.created_at).getTime() : 0;
        if (t > maxTs) maxTs = t;
      });
      localStorage.setItem(`${USER_ADMIN_REPLY_SEEN_KEY}_${APP_STATE.profile.id}`, String(maxTs));
      ADMIN_CACHE.userUnreadAdminReplies = 0;
      _lastUserUnreadAdminCount = 0;
      syncUserProfileReplyBadge();

      historyHtml = `
        <div id="admin-contact-history" class="max-h-52 overflow-y-auto space-y-2 p-2.5 rounded-2xl bg-[#effaf5] border border-[#dbece4]">
          ${rows
            .map(r => {
              const raw = String(r.message || '');
              const isAdminReply = raw.startsWith(ADMIN_REPLY_PREFIX);
              const cleanTxt = isAdminReply ? raw.slice(ADMIN_REPLY_PREFIX.length) : raw;
              const timeStr = r.created_at ? new Date(r.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '';
              return `
                <div class="flex ${isAdminReply ? 'justify-start' : 'justify-end'}">
                  <div class="max-w-[85%] rounded-2xl px-3 py-2 text-xs ${
                    isAdminReply ? 'bg-white border border-teal-200 text-slate-800 shadow-xs' : 'bg-teal-600 text-white'
                  }">
                    <div class="text-[10px] font-extrabold opacity-75 mb-0.5">${isAdminReply ? '🛡️ Admin' : (isRu ? 'Вы' : 'Siz')}</div>
                    <div class="whitespace-pre-wrap">${escapeAdminHtml(cleanTxt)}</div>
                    <div class="text-[9px] opacity-60 mt-0.5 text-right">${timeStr}</div>
                  </div>
                </div>
              `;
            })
            .join('')}
        </div>
      `;
    }
  }

  openGenericModal(
    isRu ? '📞 Связаться с админом' : "📞 Admin bilan bog'lanish",
    `
    <div class="space-y-3">
      ${
        phone
          ? `<a href="tel:${phone}" class="block p-3 rounded-2xl bg-[#effaf5] border border-[#dbece4] text-sm font-bold text-teal-800">📱 ${phone}</a>`
          : ''
      }
      ${
        tg
          ? `<a href="${tgLink}" target="_blank" class="block p-3 rounded-2xl bg-[#effaf5] border border-[#dbece4] text-sm font-bold text-sky-700">✈️ Telegram: ${tg}</a>`
          : ''
      }
      ${historyHtml}
      <div class="pt-1 space-y-2">
        <div class="text-xs font-bold text-slate-600">${isRu ? 'Написать сообщение админу:' : 'Adminga xabar yozish:'}</div>
        <textarea id="admin-contact-msg" rows="3" placeholder="${isRu ? 'Опишите ваш вопрос...' : 'Savolingizni yozing...'}" class="w-full bg-[#effaf5] border border-[#dbece4] rounded-2xl p-3 text-sm outline-none"></textarea>
        <button onclick="sendAdminContactMessage()" class="w-full py-3 rounded-2xl bg-teal-600 text-white font-bold text-sm">${isRu ? 'Отправить админу' : 'Adminga yuborish'}</button>
      </div>
    </div>
  `
  );

  setTimeout(() => {
    const hBox = document.getElementById('admin-contact-history');
    if (hBox) hBox.scrollTop = hBox.scrollHeight;
  }, 60);
};

window.sendAdminContactMessage = async function () {
  const txt = (document.getElementById('admin-contact-msg')?.value || '').trim();
  if (!txt) return;
  const isRu = typeof APP_STATE !== 'undefined' && APP_STATE.lang === 'ru';
  let { error } = await sb.from('admin_messages').insert({
    user_id: APP_STATE.profile.id,
    message: txt
  });
  if (error) {
    const res2 = await sb.from('feedbacks').insert({
      user_id: APP_STATE.profile.id,
      message: '[Admin] ' + txt
    });
    error = res2.error;
  }
  if (!error) {
    closeGenericModal();
    adminToast(isRu ? 'Сообщение отправлено админу!' : 'Xabar adminga yuborildi!');
  } else {
    adminToast(error.message, true);
  }
};

// ==========================================
// 2. OBUNA BO'LIMI (Oddiy foydalanuvchilar uchun)
// ==========================================

function renderNormalPremiumPage(showBackToAdmin) {
  const container = document.getElementById('view-premium');
  if (!container) return;

  const isRu = typeof APP_STATE !== 'undefined' && APP_STATE.lang === 'ru';
  const p = typeof APP_STATE !== 'undefined' ? APP_STATE.profile : null;
  const prem = typeof isUserPremium === 'function' ? isUserPremium(p) : false;
  const premDates = prem ? getPremiumDateRange(p) : null;
  const s = (typeof APP_STATE !== 'undefined' && APP_STATE.settings) || {};
  const price = Number(s.premium_price_uzs || 45000);
  const freeLimits = getFreeLimitValues();
  const premLimits = getPremiumLimitValues();

  container.innerHTML = `
    <div class="p-4 space-y-4 pb-24">
      ${
        showBackToAdmin
          ? `<button onclick="toggleAdminObunaPreview()" class="w-full py-2.5 rounded-2xl bg-teal-700 text-white text-xs font-extrabold shadow-sm">
              ← 🛡️ ${isRu ? 'Вернуться в Админ-панель' : 'Admin panelga qaytish'}
            </button>`
          : ''
      }

      <div class="bg-white rounded-3xl p-4 border border-[#dbece4] shadow-sm space-y-3">
        <div class="flex items-center justify-between">
          <div class="font-extrabold text-base text-slate-900">🆓 ${isRu ? 'Бесплатный тариф' : 'Bepul tarif'}</div>
          <span class="px-2.5 py-1 rounded-xl bg-slate-100 text-slate-600 text-[11px] font-bold">${isRu ? 'Лимит 24ч' : '24 soatlik limit'}</span>
        </div>
        <ul class="space-y-1.5 text-xs text-slate-600">
          <li>• ${isRu ? 'Предложения:' : 'Taklif yuborish:'} <b>${freeLimits.likes} ${isRu ? 'шт' : 'ta'}</b></li>
          <li>• ${isRu ? 'Особые предложения:' : 'Muhim taklif:'} <b>${freeLimits.supers} ${isRu ? 'шт' : 'ta'}</b></li>
          <li>• ${isRu ? 'Предложения и гости:' : 'Taklif yuborganlar va mehmonlar:'} ${isRu ? 'Скрыто (размыто)' : 'Xira (yopiq)'}</li>
        </ul>
      </div>

      <div class="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl p-4 border border-amber-300 shadow-sm space-y-3">
        <div class="flex items-center justify-between gap-2">
          <div class="font-extrabold text-base text-amber-950">👑 ${isRu ? 'Premium подписка' : 'Premium obuna'}</div>
          <span class="px-2.5 py-1 rounded-xl bg-amber-400 text-slate-950 text-xs font-extrabold">${price.toLocaleString()} ${isRu ? 'сум / мес' : "so'm / oy"}</span>
        </div>
        <ul class="space-y-1.5 text-xs text-amber-900 font-medium">
          <li>✓ ${isRu ? `До ${premLimits.likes} предложений в день (без спама, для серьёзного общения)` : `Kuniga ${premLimits.likes} ta taklif (spamsiz, jiddiy muloqot uchun)`}</li>
          <li>✓ ${isRu ? 'Просмотр всех предложений и гостей + чат' : "Kim taklif yuborgani va mehmonlarni ko'rish + yozish"}</li>
          <li>✓ ${isRu ? 'Анкета выше в поиске' : 'Qidiruvda anketangiz tepada ketma-ket turishi'}</li>
          <li>✓ ${isRu ? `${premLimits.supers} Особых предложения каждые 24 часа` : `24 soatda ${premLimits.supers} ta Muhim taklif`}</li>
          <li>✓ ${isRu ? 'Загрузка и просмотр видео до 20с' : "20s video yuklash va boshqalar videosini ko'rish"}</li>
          <li>✓ ${isRu ? '5 редактирований в месяц + Premium значок' : 'Oyiga 5 ta tahrirlash limiti + Premium znachok'}</li>
        </ul>

        ${
          prem
            ? `<div class="w-full py-3 rounded-2xl bg-emerald-600 text-white text-center text-sm font-extrabold">
                <div>✓ ${isRu ? 'Premium активен' : 'Premium obuna faol'}</div>
                ${
                  premDates && (premDates.start || premDates.end)
                    ? `<div class="text-[11px] font-semibold text-emerald-100 mt-0.5">📅 ${
                        premDates.start && premDates.end
                          ? (isRu ? `с ${premDates.start} по ${premDates.end}` : `${premDates.start} — ${premDates.end}`)
                          : (premDates.end ? (isRu ? `до ${premDates.end}` : `${premDates.end} gacha`) : '')
                      }</div>`
                    : ''
                }
              </div>`
            : `<button onclick="buyPremiumSubscription(${price})" class="w-full py-3.5 rounded-2xl bg-gradient-to-r from-rose-500 to-amber-500 text-white text-sm font-extrabold shadow-md active:scale-95">
                💳 ${isRu ? `Купить Premium (${price.toLocaleString()} сум)` : `Payme orqali Premium sotib olish (${price.toLocaleString()} so'm)`}
              </button>`
        }
      </div>
    </div>
  `;
}

window.buyPremiumSubscription = async function (price) {
  const isRu = typeof APP_STATE !== 'undefined' && APP_STATE.lang === 'ru';
  if (typeof window.startPaymePayment === 'function') {
    return window.startPaymePayment(price);
  }
  if (APP_STATE?.profile?.id) {
    await sb.from('payments').insert({
      user_id: APP_STATE.profile.id,
      amount: price,
      provider: 'Payme',
      status: 'pending'
    });
  }
  openAdminContactModal();
  adminToast(
    isRu
      ? 'Заявка создана. Свяжитесь с админом для активации.'
      : "So'rov yaratildi. Faollashtirish uchun admin bilan bog'laning."
  );
};

// ==========================================
// 3. ADMIN PANEL (100k+ server-side qidiruv va 20 tadan sahifalash)
// ==========================================

function isCurrentUserAdmin(profile) {
  const p = profile || (typeof APP_STATE !== 'undefined' ? APP_STATE.profile : null);
  const tgId = window.Telegram?.WebApp?.initDataUnsafe?.user?.id;
  if (p?.is_admin === true) return true;
  if (p?.telegram_id && ADMIN_TELEGRAM_IDS.includes(String(p.telegram_id))) return true;
  if (tgId && ADMIN_TELEGRAM_IDS.includes(String(tgId))) return true;
  return false;
}

function getAdminNavButton() {
  const navBtn =
    document.querySelector('button[onclick*="switchTab(\'premium\')"]') ||
    document.querySelector('button[onclick*="switchTab(\\"premium\\")"]');
  if (navBtn) return navBtn;
  const fixedBars = Array.from(document.querySelectorAll('nav, .fixed'));
  for (const bar of fixedBars) {
    const found = Array.from(bar.querySelectorAll('button')).find(b =>
      /obuna|подписк|admin|админ/i.test(b.textContent || '')
    );
    if (found) return found;
  }
  return null;
}

function syncAdminNavTab(overrideCount) {
  if (!isCurrentUserAdmin()) return;
  const btn = getAdminNavButton();
  if (!btn) return;

  injectBaxtDesignStyles();
  const isRu = typeof APP_STATE !== 'undefined' && APP_STATE.lang === 'ru';
  const labelText = isRu ? 'Админ' : 'Admin';
  const unreadTotal = typeof overrideCount === 'number' ? overrideCount : getAdminTotalUnreadCount();

  if (
    btn.dataset.adminLabel === labelText &&
    btn.textContent.includes(labelText) &&
    btn.dataset.adminUnread === String(unreadTotal) &&
    btn.querySelector('.baxt-nav-icon[data-icon-key="admin"]')
  ) {
    return;
  }

  btn.dataset.adminLabel = labelText;
  btn.dataset.adminUnread = String(unreadTotal);
  btn.classList.add('relative', 'baxt-nav-btn');
  btn.innerHTML = `
    <span class="baxt-nav-icon" data-icon-key="admin">${BAXT_NAV_SVGS.admin}</span>
    <span class="text-[10px] font-bold mt-0.5">${labelText}</span>
    ${
      unreadTotal > 0
        ? `<span class="absolute -top-0.5 right-1 min-w-[20px] h-[20px] px-1.5 rounded-full bg-rose-600 text-white text-[11px] font-extrabold flex items-center justify-center shadow-md border-2 border-white">${unreadTotal}</span>`
        : ''
    }
  `;
}

function ensureAdminState() {
  if (!isCurrentUserAdmin()) return false;
  if (typeof APP_STATE !== 'undefined' && APP_STATE.profile && !APP_STATE.profile.is_admin) {
    APP_STATE.profile.is_admin = true;
  }
  syncAdminNavTab();
  return true;
}

window.renderPremiumTab = function () {
  if (!ensureAdminState()) {
    return renderNormalPremiumPage(false);
  }
  if (ADMIN_CACHE.previewObuna) {
    return renderNormalPremiumPage(true);
  }
  return renderAdminDashboardPage();
};

window.openAdminPanel = function () {
  ADMIN_CACHE.previewObuna = false;
  ensureAdminState();
  if (typeof switchTab === 'function') {
    switchTab('premium');
  } else {
    renderAdminDashboardPage();
  }
};

window.toggleAdminObunaPreview = function () {
  ADMIN_CACHE.previewObuna = !ADMIN_CACHE.previewObuna;
  window.renderPremiumTab();
};

async function renderAdminDashboardPage() {
  const container = document.getElementById('view-premium');
  if (!container || !isCurrentUserAdmin()) return;

  const isRu = typeof APP_STATE !== 'undefined' && APP_STATE.lang === 'ru';

  container.innerHTML = `
    <div class="p-4 space-y-4 pb-24">
      <div class="bg-gradient-to-r from-teal-700 to-emerald-600 text-white rounded-3xl p-4 shadow-sm flex items-center justify-between gap-2">
        <div>
          <div class="text-base font-extrabold">🛡️ ${isRu ? 'Админ-панель' : 'Admin Panel'}</div>
          <div class="text-[11px] text-teal-100">${isRu ? 'Управление приложением Oila' : 'Oila ilovasini boshqarish'}</div>
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
          <button type="button" onclick="toggleAdminObunaPreview()" class="px-2.5 py-1.5 rounded-xl bg-white/20 active:scale-95 text-xs font-bold">
            👑 ${isRu ? 'Тарифы' : 'Obuna'}
          </button>
          <button id="admin-refresh-btn" type="button" onclick="loadAdminDashboardData(true)" class="px-2.5 py-1.5 rounded-xl bg-white text-teal-800 active:scale-95 text-xs font-extrabold">
            ↻ ${isRu ? 'Обновить' : 'Yangilash'}
          </button>
        </div>
      </div>

      <div id="admin-dashboard-body" class="space-y-4">
        <div class="bg-white rounded-3xl p-6 border border-[#dbece4] text-center text-sm text-slate-500">
          ${isRu ? 'Загрузка данных...' : "Ma'lumotlar yuklanmoqda..."}
        </div>
      </div>
    </div>
  `;

  await loadAdminDashboardData(false);
}

async function fetchAdminUserCounts() {
  if (typeof sb === 'undefined') return;
  const fiveMinAgo = new Date(Date.now() - 5 * 60 * 1000).toISOString();
  const [allRes, onRes, premRes, blkRes] = await Promise.allSettled([
    sb.from('profiles').select('id', { count: 'exact', head: true }),
    sb.from('profiles').select('id', { count: 'exact', head: true }).gte('last_seen_at', fiveMinAgo),
    sb.from('profiles').select('id', { count: 'exact', head: true }).eq('is_premium', true),
    sb.from('profiles').select('id', { count: 'exact', head: true }).eq('is_blocked', true)
  ]);

  ADMIN_CACHE.counts = {
    all: allRes.status === 'fulfilled' && allRes.value.count != null ? allRes.value.count : 0,
    online: onRes.status === 'fulfilled' && onRes.value.count != null ? onRes.value.count : 0,
    premium: premRes.status === 'fulfilled' && premRes.value.count != null ? premRes.value.count : 0,
    blocked: blkRes.status === 'fulfilled' && blkRes.value.count != null ? blkRes.value.count : 0
  };
}

async function fetchAdminUsersPage(pageNum) {
  if (typeof sb === 'undefined') return;
  const page = Math.max(1, Number(pageNum) || 1);
  ADMIN_CACHE.page = page;

  const from = (page - 1) * ADMIN_PAGE_SIZE;
  const to = from + ADMIN_PAGE_SIZE - 1;
  const fiveMinAgo = new Date(Date.now() - 5 * 60 * 1000).toISOString();
  const q = ADMIN_CACHE.query.trim();
  const f = ADMIN_CACHE.filter;

  let req = sb.from('profiles').select('*', { count: 'exact' });

  if (f === 'online') req = req.gte('last_seen_at', fiveMinAgo);
  else if (f === 'blocked') req = req.eq('is_blocked', true);

  if (q) {
    const safeQ = q.replace(/[,()]/g, ' ').trim();
    if (/^\d+$/.test(safeQ)) {
      req = req.or(`telegram_id.eq.${safeQ},first_name.ilike.%${safeQ}%,birth_region.ilike.%${safeQ}%`);
    } else if (safeQ) {
      req = req.or(`first_name.ilike.%${safeQ}%,birth_region.ilike.%${safeQ}%`);
    }
  }

  const { data, count, error } = await req
    .order('created_at', { ascending: false })
    .range(from, to);

  if (!error) {
    ADMIN_CACHE.users = Array.isArray(data) ? data : [];
    ADMIN_CACHE.totalFilteredUsers = count != null ? count : ADMIN_CACHE.users.length;
    cacheUsersIntoMap(ADMIN_CACHE.users);
  }
}

window.loadAdminDashboardData = async function (forceToast) {
  const body = document.getElementById('admin-dashboard-body');
  const refBtn = document.getElementById('admin-refresh-btn');
  if (typeof sb === 'undefined') return;
  const isRu = typeof APP_STATE !== 'undefined' && APP_STATE.lang === 'ru';

  if (refBtn) {
    refBtn.disabled = true;
    refBtn.textContent = '⏳ ...';
  }

  try {
    const [, , payRes, fbRes, adminMsgRes, repRes, blocksRes, settingsRes] = await Promise.allSettled([
      fetchAdminUserCounts(),
      fetchAdminUsersPage(ADMIN_CACHE.page),
      sb.from('payments').select('*').order('created_at', { ascending: false }).limit(500),
      sb.from('feedbacks').select('*').order('created_at', { ascending: false }).limit(100),
      sb.from('admin_messages').select('*').order('created_at', { ascending: false }).limit(100),
      sb.from('reports').select('*').order('created_at', { ascending: false }).limit(100),
      sb.from('blocks').select('*').limit(200),
      sb.from('app_settings').select('*').limit(1).maybeSingle()
    ]);

    ADMIN_CACHE.payments =
      payRes.status === 'fulfilled' && Array.isArray(payRes.value.data) ? payRes.value.data : [];
    ADMIN_CACHE.feedbacks =
      fbRes.status === 'fulfilled' && Array.isArray(fbRes.value.data) ? fbRes.value.data : [];
    ADMIN_CACHE.adminMessages =
      adminMsgRes.status === 'fulfilled' && Array.isArray(adminMsgRes.value.data) ? adminMsgRes.value.data : [];
    ADMIN_CACHE.reports =
      repRes.status === 'fulfilled' && Array.isArray(repRes.value.data) ? repRes.value.data : [];
    ADMIN_CACHE.userBlocks =
      blocksRes.status === 'fulfilled' && Array.isArray(blocksRes.value.data) ? blocksRes.value.data : [];

    if (settingsRes.status === 'fulfilled' && settingsRes.value.data && typeof APP_STATE !== 'undefined') {
      APP_STATE.settings = { ...(APP_STATE.settings || {}), ...settingsRes.value.data };
    }

    const neededIds = [
      ...ADMIN_CACHE.feedbacks.map(x => x.user_id),
      ...ADMIN_CACHE.adminMessages.map(x => x.user_id),
      ...ADMIN_CACHE.reports.flatMap(x => [x.reporter_id, x.reported_id]),
      ...ADMIN_CACHE.userBlocks.flatMap(x => [x.blocker_id, x.blocked_id])
    ];
    await ensureUsersInMap(neededIds);

    if (ADMIN_CACHE.section === 'inbox') {
      markInboxAsSeen();
    } else if (ADMIN_CACHE.section === 'reports') {
      markReportsAsSeen();
    } else {
      syncAdminNavTab();
    }

    _lastAdminUnreadInboxCount = getUnreadInboxCount();
    _lastAdminUnreadReportCount = getUnreadReportsCount();

    if (body) renderAdminDashboardBody();
    if (forceToast) {
      adminToast(isRu ? 'Данные обновлены ✓' : "Ma'lumotlar yangilandi ✓");
    }
  } catch (err) {
    console.error('Admin load error:', err);
    if (body) adminToast((isRu ? 'Ошибка: ' : 'Xatolik: ') + (err?.message || err), true);
  } finally {
    if (refBtn) {
      refBtn.disabled = false;
      refBtn.innerHTML = `↻ ${isRu ? 'Обновить' : 'Yangilash'}`;
    }
  }
};

function isAdminUserOnline(u) {
  if (!u?.last_seen_at) return false;
  return Date.now() - new Date(u.last_seen_at).getTime() < 5 * 60 * 1000;
}

function isAdminUserPremium(u) {
  if (typeof isUserPremium === 'function') return isUserPremium(u);
  if (!u) return false;
  return !!(u.is_premium && (!u.premium_until || new Date(u.premium_until) > new Date()));
}

function getPaymentTotals() {
  const now = new Date();
  const todayY = now.getFullYear();
  const todayM = now.getMonth();
  const todayD = now.getDate();

  let total = 0;
  let yearly = 0;
  let monthly = 0;
  let daily = 0;

  ADMIN_CACHE.payments.forEach(p => {
    const status = String(p.status || '').toLowerCase();
    const isRejected = /cancel|fail|reject|error/.test(status);
    if (isRejected) return;
    const isPaid = !status || /paid|success|completed|active|approved|done/.test(status);
    if (!isPaid) return;

    const amt = Number(p.amount ?? p.amount_uzs ?? p.sum ?? 0);
    if (!amt || isNaN(amt)) return;

    total += amt;
    if (p.created_at) {
      const d = new Date(p.created_at);
      if (d.getFullYear() === todayY) {
        yearly += amt;
        if (d.getMonth() === todayM) {
          monthly += amt;
          if (d.getDate() === todayD) {
            daily += amt;
          }
        }
      }
    }
  });

  return { total, yearly, monthly, daily };
}

function renderAdminDashboardBody() {
  const body = document.getElementById('admin-dashboard-body');
  if (!body) return;

  const isRu = typeof APP_STATE !== 'undefined' && APP_STATE.lang === 'ru';
  const totalUsers = ADMIN_CACHE.counts.all;
  const onlineCount = ADMIN_CACHE.counts.online;
  const premCount = ADMIN_CACHE.counts.premium;
  const unreadInbox = getUnreadInboxCount();
  const unreadReports = getUnreadReportsCount();
  const payTotals = getPaymentTotals();

  const s = (typeof APP_STATE !== 'undefined' && APP_STATE.settings) || {};
  const currentPrice = Number(s.premium_price_uzs || 45000);
  const freeLimits = getFreeLimitValues();
  const premLimits = getPremiumLimitValues();
  const phoneKey = getSettingKey(/phone|telefon|raqam/i, 'admin_phone', /telegram/i);
  const tgKey = getSettingKey(/telegram|tg/i, 'admin_telegram');

  const adminPhone = s[phoneKey] || '';
  const adminTg = s[tgKey] || '';

  body.innerHTML = `
    <div class="grid grid-cols-2 gap-2.5">
      <div onclick="setAdminSection('users')" class="bg-white rounded-2xl p-3.5 border border-[#dbece4] shadow-sm cursor-pointer">
        <div class="text-[11px] text-slate-500 font-semibold">${isRu ? 'Всего пользователей' : 'Umumiy foydalanuvchilar'}</div>
        <div class="text-xl font-extrabold text-slate-900 mt-0.5">${totalUsers.toLocaleString()}</div>
        <div class="text-[11px] font-bold text-emerald-600 mt-0.5">● ${isRu ? 'Онлайн:' : 'Onlayn:'} ${onlineCount.toLocaleString()}</div>
      </div>
      <div onclick="setAdminSection('payments')" class="bg-white rounded-2xl p-3.5 border border-[#dbece4] shadow-sm cursor-pointer">
        <div class="text-[11px] text-slate-500 font-semibold">${isRu ? 'Premium и оплаты' : "Premium va to'lovlar"}</div>
        <div class="text-xl font-extrabold text-amber-600 mt-0.5">👑 ${premCount.toLocaleString()}</div>
        <div class="text-[11px] font-bold text-teal-700 mt-0.5">💳 ${payTotals.total.toLocaleString()} ${isRu ? 'сум' : "so'm"}</div>
      </div>
    </div>

    <div class="bg-white rounded-3xl p-4 border border-[#dbece4] shadow-sm space-y-2.5">
      <div class="text-xs font-extrabold text-slate-800">⚙️ ${isRu ? 'Цена Premium (сум / мес)' : "Premium narxi (so'm / oy)"}</div>
      <input id="admin-prem-price-input" type="number" value="${currentPrice}"
        class="w-full bg-[#effaf5] border border-[#dbece4] rounded-xl px-3 py-2.5 text-sm font-bold outline-none" />
      <button type="button" onclick="saveAdminPremiumPrice()" class="w-full py-2.5 rounded-xl bg-teal-600 text-white text-xs font-extrabold active:scale-95">
        ${isRu ? 'Сохранить' : 'Saqlash'}
      </button>
    </div>

    <div class="bg-white rounded-3xl p-4 border border-[#dbece4] shadow-sm space-y-2.5">
      <div class="text-xs font-extrabold text-slate-800">🆓 ${isRu ? 'Лимиты бесплатного тарифа (24ч)' : 'Bepul tarif limitlari (24 soat)'}</div>
      <div class="grid grid-cols-2 gap-2">
        <div>
          <label class="text-[10px] font-bold text-slate-500">${isRu ? 'Предложения' : 'Takliflar'}</label>
          <input id="admin-free-swipes-input" type="number" value="${freeLimits.likes}"
            class="w-full mt-1 bg-[#effaf5] border border-[#dbece4] rounded-xl px-3 py-2 text-sm font-bold outline-none" />
        </div>
        <div>
          <label class="text-[10px] font-bold text-slate-500">${isRu ? 'Особые предложения' : 'Muhim takliflar'}</label>
          <input id="admin-free-super-input" type="number" value="${freeLimits.supers}"
            class="w-full mt-1 bg-[#effaf5] border border-[#dbece4] rounded-xl px-3 py-2 text-sm font-bold outline-none" />
        </div>
      </div>
      <button type="button" onclick="saveAdminFreeLimits()" class="w-full py-2.5 rounded-xl bg-teal-600 text-white text-xs font-extrabold active:scale-95">
        ${isRu ? 'Сохранить' : 'Saqlash'}
      </button>
    </div>

    <div class="bg-white rounded-3xl p-4 border border-amber-200 shadow-sm space-y-2.5">
      <div class="text-xs font-extrabold text-amber-900">👑 ${isRu ? 'Лимиты Premium тарифа (24ч)' : 'Premium tarif limitlari (24 soat)'}</div>
      <div class="grid grid-cols-2 gap-2">
        <div>
          <label class="text-[10px] font-bold text-slate-500">${isRu ? 'Предложения' : 'Takliflar'}</label>
          <input id="admin-prem-swipes-input" type="number" value="${premLimits.likes}"
            class="w-full mt-1 bg-amber-50/70 border border-amber-200 rounded-xl px-3 py-2 text-sm font-bold outline-none" />
        </div>
        <div>
          <label class="text-[10px] font-bold text-slate-500">${isRu ? 'Особые предложения' : 'Muhim takliflar'}</label>
          <input id="admin-prem-super-input" type="number" value="${premLimits.supers}"
            class="w-full mt-1 bg-amber-50/70 border border-amber-200 rounded-xl px-3 py-2 text-sm font-bold outline-none" />
        </div>
      </div>
      <button type="button" onclick="saveAdminPremiumLimits()" class="w-full py-2.5 rounded-xl bg-amber-500 text-white text-xs font-extrabold active:scale-95">
        ${isRu ? 'Сохранить' : 'Saqlash'}
      </button>
    </div>

    <div class="bg-white rounded-3xl p-4 border border-[#dbece4] shadow-sm space-y-2.5">
      <div class="text-xs font-extrabold text-slate-800">📞 ${isRu ? 'Контакты админа' : 'Admin kontaktlari'}</div>
      <div class="space-y-2">
        <div>
          <label class="text-[10px] font-bold text-slate-500">${isRu ? 'Номер телефона' : 'Telefon raqam'}</label>
          <input id="admin-phone-input" type="text" value="${String(adminPhone).replace(/"/g, '&quot;')}" placeholder="+998 90 123 45 67"
            class="w-full mt-1 bg-[#effaf5] border border-[#dbece4] rounded-xl px-3 py-2 text-sm font-semibold outline-none" />
        </div>
        <div>
          <label class="text-[10px] font-bold text-slate-500">Telegram (@username)</label>
          <input id="admin-tg-input" type="text" value="${String(adminTg).replace(/"/g, '&quot;')}" placeholder="@username"
            class="w-full mt-1 bg-[#effaf5] border border-[#dbece4] rounded-xl px-3 py-2 text-sm font-semibold outline-none" />
        </div>
      </div>
      <button type="button" onclick="saveAdminContacts()" class="w-full py-2.5 rounded-xl bg-teal-600 text-white text-xs font-extrabold active:scale-95">
        ${isRu ? 'Сохранить' : 'Saqlash'}
      </button>
    </div>

    <div class="grid grid-cols-4 gap-1 bg-white p-1.5 rounded-2xl border border-[#dbece4]">
      <button onclick="setAdminSection('users')" class="py-2 px-1 rounded-xl text-[11px] font-extrabold ${ADMIN_CACHE.section === 'users' ? 'bg-teal-600 text-white' : 'text-slate-600'}">
        👥 ${isRu ? 'Люди' : 'Odamlar'} (${totalUsers})
      </button>
      <button onclick="setAdminSection('payments')" class="py-2 px-1 rounded-xl text-[11px] font-extrabold ${ADMIN_CACHE.section === 'payments' ? 'bg-teal-600 text-white' : 'text-slate-600'}">
        💳 ${isRu ? 'Оплаты' : "To'lov"} (${ADMIN_CACHE.payments.length})
      </button>
      <button onclick="setAdminSection('inbox')" class="py-2 px-1 rounded-xl text-[11px] font-extrabold flex items-center justify-center gap-1 ${ADMIN_CACHE.section === 'inbox' ? 'bg-teal-600 text-white' : 'text-slate-600'}">
        📩 ${isRu ? 'Письма' : 'Xabar'}
        ${unreadInbox > 0 ? `<span class="px-1.5 py-0.5 rounded-full bg-rose-600 text-white text-[10px] font-extrabold">${unreadInbox}</span>` : ''}
      </button>
      <button onclick="setAdminSection('reports')" class="py-2 px-1 rounded-xl text-[11px] font-extrabold flex items-center justify-center gap-1 ${ADMIN_CACHE.section === 'reports' ? 'bg-teal-600 text-white' : 'text-slate-600'}">
        🚨 ${isRu ? 'Жалобы' : 'Shikoyat'} (${ADMIN_CACHE.reports.length})
        ${unreadReports > 0 ? `<span class="px-1.5 py-0.5 rounded-full bg-rose-600 text-white text-[10px] font-extrabold">${unreadReports}</span>` : ''}
      </button>
    </div>

    <div id="admin-section-content"></div>
  `;

  renderAdminSectionContent();
}

window.setAdminSection = function (sec) {
  ADMIN_CACHE.section = sec;
  if (sec === 'inbox') {
    markInboxAsSeen();
  } else if (sec === 'reports') {
    markReportsAsSeen();
  }
  renderAdminDashboardBody();
};

window.setAdminUserFilter = async function (f) {
  ADMIN_CACHE.filter = f;
  ADMIN_CACHE.page = 1;
  await fetchAdminUsersPage(1);
  renderAdminSectionContent();
};

window.filterAdminUsers = function (val) {
  ADMIN_CACHE.query = val || '';
  clearTimeout(_adminSearchTimer);
  _adminSearchTimer = setTimeout(async () => {
    ADMIN_CACHE.page = 1;
    await fetchAdminUsersPage(1);
    renderAdminUsersList();
  }, 350);
};

window.goToAdminUsersPage = async function (pageNum) {
  const totalPages = Math.max(1, Math.ceil(ADMIN_CACHE.totalFilteredUsers / ADMIN_PAGE_SIZE));
  const target = Math.min(Math.max(1, Number(pageNum) || 1), totalPages);
  await fetchAdminUsersPage(target);
  renderAdminUsersList();
  document.getElementById('admin-user-search')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
};

window.jumpToAdminUsersPage = function () {
  const val = document.getElementById('admin-page-jump-input')?.value;
  if (val) goToAdminUsersPage(Number(val));
};

function buildPaginationHtml(currentPage, totalPages) {
  if (totalPages <= 1) return '';
  const isRu = typeof APP_STATE !== 'undefined' && APP_STATE.lang === 'ru';
  const pages = new Set([1, totalPages, currentPage - 1, currentPage, currentPage + 1]);
  const sorted = Array.from(pages).filter(p => p >= 1 && p <= totalPages).sort((a, b) => a - b);

  let btns = `
    <button onclick="goToAdminUsersPage(${currentPage - 1})" ${currentPage <= 1 ? 'disabled' : ''}
      class="px-2.5 py-1.5 rounded-xl border border-[#dbece4] bg-white text-xs font-extrabold ${currentPage <= 1 ? 'opacity-40' : 'active:scale-95'}">‹</button>
  `;

  let prev = 0;
  sorted.forEach(p => {
    if (prev && p - prev > 1) {
      btns += `<span class="px-1 text-xs text-slate-400 font-bold">…</span>`;
    }
    btns += `
      <button onclick="goToAdminUsersPage(${p})"
        class="min-w-[32px] py-1.5 px-2 rounded-xl text-xs font-extrabold ${
          p === currentPage ? 'bg-teal-600 text-white shadow-sm' : 'bg-white border border-[#dbece4] text-slate-700'
        }">${p.toLocaleString()}</button>
    `;
    prev = p;
  });

  btns += `
    <button onclick="goToAdminUsersPage(${currentPage + 1})" ${currentPage >= totalPages ? 'disabled' : ''}
      class="px-2.5 py-1.5 rounded-xl border border-[#dbece4] bg-white text-xs font-extrabold ${currentPage >= totalPages ? 'opacity-40' : 'active:scale-95'}">›</button>
  `;

  return `
    <div class="bg-white rounded-2xl p-3 border border-[#dbece4] space-y-2.5 shadow-sm">
      <div class="flex flex-wrap items-center justify-center gap-1">${btns}</div>
      ${
        totalPages > 5
          ? `<div class="flex items-center justify-center gap-2 pt-1 border-t border-slate-100">
              <span class="text-[11px] text-slate-500 font-bold">${isRu ? 'Стр.' : 'Sahifa:'}</span>
              <input id="admin-page-jump-input" type="number" min="1" max="${totalPages}" placeholder="1..${totalPages}"
                class="w-24 bg-[#effaf5] border border-[#dbece4] rounded-xl px-2.5 py-1 text-xs font-bold outline-none text-center" />
              <button onclick="jumpToAdminUsersPage()" class="px-3 py-1 rounded-xl bg-teal-600 text-white text-xs font-bold">
                ${isRu ? 'Перейти' : "O'tish"}
              </button>
            </div>`
          : ''
      }
    </div>
  `;
}

function renderAdminSectionContent() {
  const box = document.getElementById('admin-section-content');
  if (!box) return;
  const isRu = typeof APP_STATE !== 'undefined' && APP_STATE.lang === 'ru';

  if (ADMIN_CACHE.section === 'users') {
    const f = ADMIN_CACHE.filter;
    const c = ADMIN_CACHE.counts;
    const blockedCount = c.blocked + ADMIN_CACHE.userBlocks.length;

    box.innerHTML = `
      <div class="space-y-3">
        <input id="admin-user-search" type="text" value="${ADMIN_CACHE.query.replace(/"/g, '&quot;')}"
          oninput="filterAdminUsers(this.value)"
          placeholder="${isRu ? '🔍 Поиск по базе: имя, регион или TG ID...' : "🔍 Bazadan qidirish: ism, viloyat yoki TG ID..."}"
          class="w-full bg-white border border-[#dbece4] rounded-2xl px-3.5 py-2.5 text-sm outline-none shadow-sm" />

        <div class="flex gap-1.5 overflow-x-auto pb-1">
          <button onclick="setAdminUserFilter('all')" class="px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap ${f === 'all' ? 'bg-teal-600 text-white' : 'bg-white border border-[#dbece4] text-slate-600'}">
            🆕 ${isRu ? 'Новые / Все' : 'Yangi / Barchasi'} (${c.all})
          </button>
          <button onclick="setAdminUserFilter('online')" class="px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap ${f === 'online' ? 'bg-emerald-600 text-white' : 'bg-white border border-[#dbece4] text-slate-600'}">
            ● ${isRu ? 'Онлайн' : 'Onlayn'} (${c.online})
          </button>
          <button onclick="setAdminUserFilter('blocked')" class="px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap ${f === 'blocked' ? 'bg-rose-600 text-white' : 'bg-white border border-[#dbece4] text-slate-600'}">
            🚫 ${isRu ? 'Заблокированные' : 'Bloklanganlar'} (${blockedCount})
          </button>
        </div>

        <div id="admin-users-list" class="space-y-2.5"></div>
      </div>
    `;
    renderAdminUsersList();
    return;
  }

  if (ADMIN_CACHE.section === 'payments') {
    const totals = getPaymentTotals();
    const cur = isRu ? 'сум' : "so'm";
    const premUsersCount = ADMIN_CACHE.counts.premium;

    box.innerHTML = `
      <div class="space-y-3">
        <div class="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-4 border border-amber-300 shadow-sm flex items-center justify-between">
          <div>
            <div class="text-xs font-extrabold text-amber-950">👑 ${isRu ? 'Количество Premium подписчиков' : "Premium obuna bo'lganlar soni"}</div>
            <div class="text-[11px] text-amber-700 mt-0.5">💳 ${isRu ? 'Всего платежей:' : "Jami to'lovlar:"} ${ADMIN_CACHE.payments.length} ${isRu ? 'шт' : 'ta'}</div>
          </div>
          <div class="text-2xl font-extrabold text-amber-600">${premUsersCount.toLocaleString()}</div>
        </div>

        <div class="grid grid-cols-2 gap-2">
          <div class="bg-white rounded-2xl p-3 border border-[#dbece4] shadow-sm text-center">
            <div class="text-[11px] text-slate-500 font-bold">📅 ${isRu ? 'За сегодня' : 'Kunlik tushum'}</div>
            <div class="text-sm font-extrabold text-amber-600 mt-1">${totals.daily.toLocaleString()} ${cur}</div>
          </div>
          <div class="bg-white rounded-2xl p-3 border border-[#dbece4] shadow-sm text-center">
            <div class="text-[11px] text-slate-500 font-bold">🗓️ ${isRu ? 'За месяц' : 'Oylik tushum'}</div>
            <div class="text-sm font-extrabold text-emerald-700 mt-1">${totals.monthly.toLocaleString()} ${cur}</div>
          </div>
          <div class="bg-white rounded-2xl p-3 border border-[#dbece4] shadow-sm text-center">
            <div class="text-[11px] text-slate-500 font-bold">📆 ${isRu ? 'За год' : 'Yillik tushum'}</div>
            <div class="text-sm font-extrabold text-sky-700 mt-1">${totals.yearly.toLocaleString()} ${cur}</div>
          </div>
          <div class="bg-white rounded-2xl p-3 border border-[#dbece4] shadow-sm text-center">
            <div class="text-[11px] text-slate-500 font-bold">💰 ${isRu ? 'Всего' : 'Umumiy tushum'}</div>
            <div class="text-sm font-extrabold text-teal-700 mt-1">${totals.total.toLocaleString()} ${cur}</div>
          </div>
        </div>
      </div>
    `;
    return;
  }

  if (ADMIN_CACHE.section === 'inbox') {
    const combined = getAllInboxItems().sort(
      (a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0)
    );

    if (!combined.length) {
      box.innerHTML = `<div class="bg-white rounded-3xl p-6 border border-[#dbece4] text-center text-sm text-slate-400">${isRu ? 'Сообщений пока нет.' : "Adminga yozilgan xabarlar yo'q."}</div>`;
      return;
    }

    box.innerHTML = `
      <div class="space-y-2.5">
        <button onclick="adminClearAllInbox()" class="w-full py-2 rounded-2xl bg-rose-50 text-rose-700 border border-rose-200 text-xs font-extrabold">
          🗑 ${isRu ? 'Очистить все сообщения' : 'Barcha xabarlarni tozalash'}
        </button>
        ${combined.map(item => {
          const uid = item.user_id || item.sender_id;
          const author = ADMIN_CACHE.userMap[uid] || ADMIN_CACHE.users.find(u => u.id === uid);
          const photo = author?.photos?.[0] || 'https://placehold.co/100';
          const dateStr = item.created_at ? new Date(item.created_at).toLocaleString() : '';
          const rawText = String(item.message || item.text || item.content || '');
          const isAdminReply = rawText.startsWith(ADMIN_REPLY_PREFIX);
          const text = isAdminReply ? rawText.slice(ADMIN_REPLY_PREFIX.length) : rawText;

          return `
            <div class="bg-white rounded-2xl p-3.5 border ${isAdminReply ? 'border-teal-300 bg-teal-50/30' : 'border-[#dbece4]'} shadow-sm space-y-2.5">
              <div class="flex items-center justify-between gap-2">
                <div class="flex items-center gap-2.5 cursor-pointer" onclick="${author ? `openUserProfileModal('${author.id}')` : ''}">
                  <img src="${photo}" onerror="this.src='https://placehold.co/100'" class="w-10 h-10 rounded-full object-cover border border-[#dbece4]" />
                  <div>
                    <div class="font-extrabold text-xs text-slate-900">
                      ${isAdminReply ? `🛡️ Admin → ${author ? author.first_name : uid}` : (author ? `${author.first_name}, ${author.age}` : (uid || 'User'))}
                    </div>
                    <div class="text-[10px] text-slate-400">${dateStr}</div>
                  </div>
                </div>
                <span class="px-2 py-0.5 rounded-lg ${isAdminReply ? 'bg-emerald-100 text-emerald-800' : 'bg-teal-50 text-teal-700'} text-[10px] font-bold">
                  ${isAdminReply ? (isRu ? 'Ваш ответ' : 'Javobingiz') : (item._src === 'admin_messages' ? (isRu ? 'Админу' : 'Adminga') : (isRu ? 'Отзыв' : 'Fikr'))}
                </span>
              </div>

              <p class="text-sm text-slate-800 bg-[#effaf5] rounded-xl p-2.5 whitespace-pre-wrap">${escapeAdminHtml(text)}</p>

              <div class="flex gap-2">
                ${
                  author && !isAdminReply
                    ? `<button onclick="openAdminDirectReplyModal('${author.id}')" class="flex-1 py-2 rounded-xl bg-teal-600 text-white text-xs font-extrabold">
                        💬 ${isRu ? 'Ответить' : 'Javob berish'}
                      </button>
                      <button onclick="openUserProfileModal('${author.id}')" class="px-3 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold">
                        👁️ ${isRu ? 'Профиль' : 'Profil'}
                      </button>`
                    : '<div class="flex-1"></div>'
                }
                <button onclick="adminDeleteInboxItem('${item._src}', '${item.id}')" class="px-3 py-2 rounded-xl bg-rose-100 text-rose-700 text-xs font-bold">
                  🗑
                </button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
    return;
  }

  if (ADMIN_CACHE.section === 'reports') {
    if (!ADMIN_CACHE.reports.length) {
      box.innerHTML = `<div class="bg-white rounded-3xl p-6 border border-[#dbece4] text-center text-sm text-slate-400">${isRu ? 'Жалоб пока нет.' : "Hozircha shikoyatlar yo'q."}</div>`;
      return;
    }
    box.innerHTML = `
      <div class="space-y-2.5">
        <button onclick="adminClearAllReports()" class="w-full py-2 rounded-2xl bg-rose-50 text-rose-700 border border-rose-200 text-xs font-extrabold">
          🗑 ${isRu ? 'Очистить все жалобы' : 'Barcha shikoyatlarni tozalash'}
        </button>
        ${ADMIN_CACHE.reports.map(rep => {
          const target = ADMIN_CACHE.userMap[rep.reported_id] || ADMIN_CACHE.users.find(u => u.id === rep.reported_id);
          const reporter = ADMIN_CACHE.userMap[rep.reporter_id] || ADMIN_CACHE.users.find(u => u.id === rep.reporter_id);
          const targetIdLabel = getUserDisplayId(target, rep.reported_id);
          const reporterIdLabel = getUserDisplayId(reporter, rep.reporter_id);
          const photo = target?.photos?.[0] || 'https://placehold.co/100';
          const dateStr = rep.created_at ? new Date(rep.created_at).toLocaleString() : '';

          return `
            <div class="bg-white rounded-2xl p-3.5 border border-rose-200 space-y-2.5 shadow-sm">
              <div class="flex items-center justify-between gap-2">
                <div class="flex items-center gap-2.5 min-w-0">
                  <img src="${photo}" onerror="this.src='https://placehold.co/100'" class="w-11 h-11 rounded-full object-cover border border-rose-200 shrink-0" />
                  <div class="min-w-0">
                    <div class="text-xs font-extrabold text-rose-700 truncate">
                      🚨 ${target ? `${target.first_name}, ${target.age}` : 'User'} <span class="text-[10px] font-bold text-slate-500">(ID: ${targetIdLabel})</span>
                    </div>
                    <div class="text-[11px] text-slate-500 truncate">
                      ${isRu ? 'От:' : 'Kimdan:'} ${reporter ? reporter.first_name : 'User'} <span class="text-[10px] text-slate-400">(ID: ${reporterIdLabel})</span>
                    </div>
                    <div class="text-[10px] text-slate-400">${dateStr}</div>
                  </div>
                </div>
                <button onclick="adminDeleteReport('${rep.id}')" title="${isRu ? 'Удалить жалобу' : "Shikoyatni o'chirish"}" class="px-2.5 py-1.5 rounded-xl bg-rose-100 text-rose-700 text-xs font-bold shrink-0">
                  🗑
                </button>
              </div>

              <p class="text-sm text-slate-800 bg-rose-50/60 rounded-xl p-2.5">${escapeAdminHtml(rep.reason || rep.message || '')}</p>

              <div class="grid grid-cols-2 gap-2">
                ${
                  rep.reporter_id && rep.reported_id
                    ? `<button onclick="openAdminReportChat('${rep.reporter_id}', '${rep.reported_id}')" class="col-span-2 py-2 rounded-xl bg-teal-600 text-white text-xs font-extrabold">
                        💬 ${isRu ? 'Посмотреть переписку' : "Chat tarixini ko'rish"}
                      </button>`
                    : ''
                }
                ${
                  target
                    ? `<button onclick="openUserProfileModal('${target.id}')" class="py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold">👁️ ${isRu ? 'Анкета' : 'Anketa'}</button>
                       <button onclick="adminToggleBlock('${target.id}', ${!!target.is_blocked})" class="py-2 rounded-xl ${target.is_blocked ? 'bg-emerald-600' : 'bg-rose-600'} text-white text-xs font-bold">
                         ${target.is_blocked ? (isRu ? '✅ Разблокировать' : '✅ Blokdan chiqarish') : (isRu ? '🚫 Заблокировать' : '🚫 Bloklash')}
                       </button>`
                    : ''
                }
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }
}

window.adminDeleteInboxItem = async function (table, id) {
  if (typeof sb === 'undefined') return;
  const isRu = typeof APP_STATE !== 'undefined' && APP_STATE.lang === 'ru';
  const { error } = await sb.from(table).delete().eq('id', id);
  if (!error) {
    if (table === 'admin_messages') {
      ADMIN_CACHE.adminMessages = ADMIN_CACHE.adminMessages.filter(m => String(m.id) !== String(id));
    } else {
      ADMIN_CACHE.feedbacks = ADMIN_CACHE.feedbacks.filter(f => String(f.id) !== String(id));
    }
    syncAdminNavTab();
    renderAdminDashboardBody();
    adminToast(isRu ? 'Удалено ✓' : "O'chirildi ✓");
  } else {
    adminToast(error.message, true);
  }
};

window.adminClearAllInbox = async function () {
  if (typeof sb === 'undefined') return;
  const isRu = typeof APP_STATE !== 'undefined' && APP_STATE.lang === 'ru';
  if (!confirm(isRu ? 'Удалить все сообщения и отзывы?' : "Barcha xabarlar va fikrlarni o'chirmoqchimisiz?")) return;

  await Promise.allSettled([
    sb.from('admin_messages').delete().neq('id', '00000000-0000-0000-0000-000000000000'),
    sb.from('feedbacks').delete().neq('id', '00000000-0000-0000-0000-000000000000')
  ]);
  ADMIN_CACHE.adminMessages = [];
  ADMIN_CACHE.feedbacks = [];
  markInboxAsSeen();
  renderAdminDashboardBody();
  adminToast(isRu ? 'Очищено ✓' : 'Tozalandi ✓');
};

window.adminDeleteReport = async function (id) {
  if (typeof sb === 'undefined') return;
  const isRu = typeof APP_STATE !== 'undefined' && APP_STATE.lang === 'ru';
  const { error } = await sb.from('reports').delete().eq('id', id);
  if (!error) {
    ADMIN_CACHE.reports = ADMIN_CACHE.reports.filter(r => String(r.id) !== String(id));
    syncAdminNavTab();
    renderAdminDashboardBody();
    adminToast(isRu ? 'Жалоба удалена ✓' : "Shikoyat o'chirildi ✓");
  } else {
    adminToast(error.message, true);
  }
};

window.adminClearAllReports = async function () {
  if (typeof sb === 'undefined') return;
  const isRu = typeof APP_STATE !== 'undefined' && APP_STATE.lang === 'ru';
  if (!confirm(isRu ? 'Удалить все жалобы?' : "Barcha shikoyatlarni o'chirmoqchimisiz?")) return;

  const { error } = await sb.from('reports').delete().neq('id', '00000000-0000-0000-0000-000000000000');
  if (!error) {
    ADMIN_CACHE.reports = [];
    markReportsAsSeen();
    renderAdminDashboardBody();
    adminToast(isRu ? 'Все жалобы удалены ✓' : 'Barcha shikoyatlar tozalandi ✓');
  } else {
    adminToast(error.message, true);
  }
};

function renderAdminUsersList() {
  const listEl = document.getElementById('admin-users-list');
  if (!listEl) return;

  const isRu = typeof APP_STATE !== 'undefined' && APP_STATE.lang === 'ru';
  const f = ADMIN_CACHE.filter;
  const pageUsers = ADMIN_CACHE.users;
  const totalPages = Math.max(1, Math.ceil(ADMIN_CACHE.totalFilteredUsers / ADMIN_PAGE_SIZE));

  let html = '';

  if (pageUsers.length) {
    html += `<div class="text-[11px] font-bold text-slate-500 px-1">
      ${isRu ? 'Найдено:' : 'Topildi:'} <b>${ADMIN_CACHE.totalFilteredUsers.toLocaleString()}</b> · ${isRu ? 'Стр.' : 'Sahifa'} ${ADMIN_CACHE.page}/${totalPages}
    </div>`;

    html += pageUsers.map(u => {
      const photo = u.photos?.[0] || 'https://placehold.co/100';
      const prem = isAdminUserPremium(u);
      const premDates = prem ? getPremiumDateRange(u) : null;
      const online = isAdminUserOnline(u);
      const blocked = !!u.is_blocked;
      const verified = !!u.is_verified;
      const regDate = u.created_at ? formatShortDate(u.created_at) : '';
      const marriageMeta = formatAdminMarriageMeta(u, isRu);

      return `
        <div class="bg-white rounded-2xl p-3 border ${blocked ? 'border-rose-300 bg-rose-50/40' : 'border-[#dbece4]'} shadow-sm space-y-2.5">
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-2.5 min-w-0 cursor-pointer" onclick="openUserProfileModal('${u.id}')">
              <div class="relative shrink-0">
                <img src="${photo}" onerror="this.src='https://placehold.co/100'" class="w-14 h-14 rounded-2xl object-cover border border-[#dbece4]" />
                ${online ? `<span class="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white"></span>` : ''}
              </div>
              <div class="min-w-0">
                <div class="font-extrabold text-sm text-slate-900 truncate">
                  ${u.first_name || 'User'}, ${u.age || ''} ${verified ? '✅' : ''} ${prem ? '👑' : ''} ${blocked ? '🚫' : ''}
                </div>
                <div class="text-[11px] text-slate-500 truncate">📍 ${u.birth_region || '-'}</div>
                ${marriageMeta ? `<div class="text-[10px] font-semibold text-teal-800 truncate">${marriageMeta}</div>` : ''}
                <div class="text-[10px] text-slate-400">TG: ${u.telegram_id || '-'} ${regDate ? `· ${regDate}` : ''}</div>
                ${
                  prem && premDates && (premDates.start || premDates.end)
                    ? `<div class="text-[10px] font-bold text-amber-700 mt-0.5">👑 ${
                        premDates.start && premDates.end
                          ? (isRu ? `с ${premDates.start} по ${premDates.end}` : `${premDates.start} — ${premDates.end}`)
                          : (premDates.end ? (isRu ? `до ${premDates.end}` : `${premDates.end} gacha`) : '')
                      }</div>`
                    : ''
                }
              </div>
            </div>
          </div>

          ${blocked ? `
            <button onclick="adminToggleBlock('${u.id}', true)" class="w-full py-2 rounded-xl bg-emerald-600 text-white text-xs font-extrabold">
              ✅ ${isRu ? 'Разблокировать' : 'Blokdan chiqarish'}
            </button>
          ` : ''}

          <div class="grid grid-cols-6 gap-1 pt-1 border-t border-slate-100">
            <button onclick="openUserProfileModal('${u.id}')" title="${isRu ? 'Профиль' : 'Profil'}" class="py-1.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold">👁️</button>
            <button onclick="openAdminDirectReplyModal('${u.id}')" title="${isRu ? 'Написать' : 'Xabar'}" class="py-1.5 rounded-xl bg-teal-50 text-teal-700 text-xs font-bold">💬</button>
            <button onclick="adminToggleVerified('${u.id}', ${verified})" title="${isRu ? 'Проверен' : 'Tasdiqlash'}" class="py-1.5 rounded-xl ${verified ? 'bg-emerald-600 text-white' : 'bg-emerald-50 text-emerald-700'} text-xs font-bold">✅</button>
            <button onclick="adminTogglePremium('${u.id}', ${prem})" title="Premium" class="py-1.5 rounded-xl ${prem ? 'bg-amber-400 text-slate-950' : 'bg-amber-50 text-amber-700'} text-xs font-bold">👑</button>
            <button onclick="adminToggleBlock('${u.id}', ${blocked})" title="${isRu ? 'Блок' : 'Blok'}" class="py-1.5 rounded-xl ${blocked ? 'bg-emerald-600 text-white' : 'bg-rose-50 text-rose-600'} text-xs font-bold">
              ${blocked ? '🔓' : '🚫'}
            </button>
            <button onclick="adminDeleteUser('${u.id}')" title="${isRu ? 'Удалить' : "O'chirish"}" class="py-1.5 rounded-xl bg-rose-100 text-rose-700 text-xs font-bold">🗑</button>
          </div>
        </div>
      `;
    }).join('');

    html += buildPaginationHtml(ADMIN_CACHE.page, totalPages);
  }

  if (f === 'blocked' && ADMIN_CACHE.userBlocks.length) {
    html += `
      <div class="pt-2 space-y-2">
        <div class="text-xs font-extrabold text-slate-600 px-1">
          🔒 ${isRu ? 'Взаимные блокировки пользователей' : "Foydalanuvchilar o'rtasidagi bloklar"}
        </div>
        ${ADMIN_CACHE.userBlocks.map(b => {
          const blocker = ADMIN_CACHE.userMap[b.blocker_id];
          const blockedU = ADMIN_CACHE.userMap[b.blocked_id];
          return `
            <div class="bg-white rounded-2xl p-3 border border-rose-200 flex items-center justify-between gap-2">
              <div class="text-xs min-w-0">
                <div class="font-bold text-slate-800 truncate">${blocker ? blocker.first_name : b.blocker_id} → ${blockedU ? blockedU.first_name : b.blocked_id}</div>
              </div>
              <button onclick="adminRemoveUserBlock('${b.blocker_id}', '${b.blocked_id}')" class="px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-extrabold shrink-0">
                ✅ ${isRu ? 'Разблокировать' : 'Blokdan chiqarish'}
              </button>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  if (!html) {
    html = `<div class="bg-white rounded-2xl p-6 border border-[#dbece4] text-center text-sm text-slate-400">${isRu ? 'Ничего не найдено.' : 'Hech narsa topilmadi.'}</div>`;
  }

  listEl.innerHTML = html;
}

window.openAdminDirectReplyModal = function (userId) {
  const isRu = typeof APP_STATE !== 'undefined' && APP_STATE.lang === 'ru';
  const u = ADMIN_CACHE.userMap[userId] || ADMIN_CACHE.users.find(x => x.id === userId);

  const old = document.getElementById('baxt-admin-reply-modal');
  if (old) old.remove();

  const modal = document.createElement('div');
  modal.id = 'baxt-admin-reply-modal';
  modal.className = 'fixed inset-0 z-[99999] bg-black/60 flex items-end sm:items-center justify-center p-0 sm:p-4';
  modal.innerHTML = `
    <div class="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl p-4 space-y-3 shadow-2xl">
      <div class="flex items-center justify-between">
        <div class="font-extrabold text-sm text-teal-800">
          🛡️ ${isRu ? 'Ответ пользователю:' : 'Foydalanuvchiga javob:'} ${u ? `${u.first_name}, ${u.age}` : userId}
        </div>
        <button onclick="document.getElementById('baxt-admin-reply-modal')?.remove()" class="w-8 h-8 rounded-full bg-slate-100 text-slate-700 font-bold">✕</button>
      </div>
      <textarea id="admin-direct-reply-text" rows="4" placeholder="${isRu ? 'Напишите ответ от имени админа...' : 'Admin nomidan javob yozing...'}"
        class="w-full bg-[#effaf5] border border-[#dbece4] rounded-2xl p-3 text-sm outline-none"></textarea>
      <button onclick="sendAdminDirectReply('${userId}')" class="w-full py-3 rounded-2xl bg-teal-600 text-white font-extrabold text-sm active:scale-95">
        ➤ ${isRu ? 'Отправить ответ' : 'Javobni yuborish'}
      </button>
    </div>
  `;
  document.body.appendChild(modal);
};

window.sendAdminDirectReply = async function (userId) {
  const txt = (document.getElementById('admin-direct-reply-text')?.value || '').trim();
  if (!txt || typeof sb === 'undefined') return;
  const isRu = typeof APP_STATE !== 'undefined' && APP_STATE.lang === 'ru';

  const { error } = await sb.from('admin_messages').insert({
    user_id: String(userId),
    message: ADMIN_REPLY_PREFIX + txt
  });

  if (!error) {
    document.getElementById('baxt-admin-reply-modal')?.remove();
    adminToast(isRu ? 'Ответ отправлен ✓' : 'Javob yuborildi ✓');
    loadAdminDashboardData(false);
  } else {
    adminToast(error.message, true);
  }
};

window.openAdminReportChat = async function (user1Id, user2Id) {
  if (typeof sb === 'undefined') return;
  const isRu = typeof APP_STATE !== 'undefined' && APP_STATE.lang === 'ru';
  await ensureUsersInMap([user1Id, user2Id]);

  const u1 = ADMIN_CACHE.userMap[user1Id] || ADMIN_CACHE.users.find(u => u.id === user1Id);
  const u2 = ADMIN_CACHE.userMap[user2Id] || ADMIN_CACHE.users.find(u => u.id === user2Id);
  const u1IdLabel = getUserDisplayId(u1, user1Id);
  const u2IdLabel = getUserDisplayId(u2, user2Id);
  const isTargetBlocked = !!(u2 && u2.is_blocked);

  const old = document.getElementById('baxt-admin-chat-modal');
  if (old) old.remove();

  const modal = document.createElement('div');
  modal.id = 'baxt-admin-chat-modal';
  modal.className = 'fixed inset-0 z-[99999] bg-black/60 flex items-end sm:items-center justify-center p-0 sm:p-4';
  modal.innerHTML = `
    <div class="bg-[#effaf5] w-full max-w-md h-[85vh] rounded-t-3xl sm:rounded-3xl flex flex-col overflow-hidden shadow-2xl">
      <div class="bg-white px-4 py-3 border-b border-[#dbece4] flex items-center justify-between gap-2">
        <div class="min-w-0 space-y-0.5">
          <div class="text-xs font-extrabold text-teal-800 truncate">
            💬 ${u1 ? u1.first_name : 'User 1'} <span class="font-bold text-slate-500">(ID: ${u1IdLabel})</span>
            ↔
            ${u2 ? u2.first_name : 'User 2'} <span class="font-bold text-rose-600">(ID: ${u2IdLabel})</span>
          </div>
          <div class="text-[10px] text-slate-400">${isRu ? 'История переписки (жалоба)' : "Shikoyat bo'yicha chat tarixi"}</div>
        </div>
        <button onclick="document.getElementById('baxt-admin-chat-modal')?.remove()" class="w-8 h-8 rounded-full bg-slate-100 text-slate-700 font-bold shrink-0">✕</button>
      </div>
      <div id="admin-report-chat-body" class="flex-1 overflow-y-auto p-3 space-y-2">
        <div class="text-center text-xs text-slate-500 py-8">${isRu ? 'Загрузка сообщений...' : 'Xabarlar yuklanmoqda...'}</div>
      </div>
      ${
        u2
          ? `<div class="bg-white px-4 py-2.5 border-t border-[#dbece4] flex items-center gap-2">
              <button onclick="adminToggleBlock('${u2.id}', ${isTargetBlocked}); document.getElementById('baxt-admin-chat-modal')?.remove();"
                class="flex-1 py-2.5 rounded-xl ${isTargetBlocked ? 'bg-emerald-600' : 'bg-rose-600'} text-white text-xs font-extrabold">
                ${isTargetBlocked ? (isRu ? `✅ Разблокировать ${u2.first_name}` : `✅ ${u2.first_name} ni blokdan chiqarish`) : (isRu ? `🚫 Заблокировать ${u2.first_name}` : `🚫 ${u2.first_name} ni bloklash`)}
              </button>
            </div>`
          : ''
      }
    </div>
  `;
  document.body.appendChild(modal);

  const bodyEl = document.getElementById('admin-report-chat-body');
  const { data: msgs, error } = await sb
    .from('messages')
    .select('*')
    .or(`and(sender_id.eq.${user1Id},receiver_id.eq.${user2Id}),and(sender_id.eq.${user2Id},receiver_id.eq.${user1Id})`)
    .order('created_at', { ascending: true })
    .limit(200);

  if (error) {
    bodyEl.innerHTML = `<div class="text-center text-xs text-rose-600 py-8">${error.message}</div>`;
    return;
  }

  if (!msgs || !msgs.length) {
    bodyEl.innerHTML = `<div class="text-center text-xs text-slate-500 py-8">${isRu ? 'Сообщений не найдено.' : 'Xabarlar topilmadi.'}</div>`;
    return;
  }

  bodyEl.innerHTML = msgs
    .map(m => {
      const isTarget = m.sender_id === user2Id;
      const senderName = isTarget ? (u2?.first_name || 'Reported') : (u1?.first_name || 'Reporter');
      const senderIdLabel = isTarget ? u2IdLabel : u1IdLabel;
      const txt = m.text || m.content || m.message || '';
      const media = m.media_url || m.image_url || m.video_url || m.audio_url || '';
      const timeStr = m.created_at ? new Date(m.created_at).toLocaleString() : '';

      return `
        <div class="flex flex-col ${isTarget ? 'items-start' : 'items-end'}">
          <div class="max-w-[82%] rounded-2xl p-2.5 text-xs shadow-sm ${
            isTarget ? 'bg-white border border-rose-200 text-slate-800' : 'bg-teal-600 text-white'
          }">
            <div class="text-[10px] font-extrabold opacity-75 mb-1">${senderName} (ID: ${senderIdLabel}) ${isTarget ? '🚨' : ''}</div>
            ${media ? `<a href="${media}" target="_blank" class="underline block mb-1 break-all">📎 Media fayl</a>` : ''}
            ${txt ? `<div class="whitespace-pre-wrap">${escapeAdminHtml(txt)}</div>` : ''}
            <div class="text-[9px] opacity-60 mt-1 text-right">${timeStr}</div>
          </div>
        </div>
      `;
    })
    .join('');

  bodyEl.scrollTop = bodyEl.scrollHeight;
};

window.adminRemoveUserBlock = async function (blockerId, blockedId) {
  if (typeof sb === 'undefined') return;
  const isRu = typeof APP_STATE !== 'undefined' && APP_STATE.lang === 'ru';
  const { error } = await sb.from('blocks').delete().eq('blocker_id', blockerId).eq('blocked_id', blockedId);
  if (!error) {
    ADMIN_CACHE.userBlocks = ADMIN_CACHE.userBlocks.filter(
      b => !(b.blocker_id === blockerId && b.blocked_id === blockedId)
    );
    renderAdminDashboardBody();
    adminToast(isRu ? 'Разблокировано ✓' : 'Blokdan chiqarildi ✓');
  }
};

async function updateAppSettingsRow(payload) {
  if (typeof sb === 'undefined') return false;
  if (typeof APP_STATE !== 'undefined') {
    APP_STATE.settings = { ...(APP_STATE.settings || {}), ...payload };
  }
  const settingId = APP_STATE?.settings?.id || 1;
  let { error } = await sb.from('app_settings').update(payload).eq('id', settingId);
  if (error) {
    const res2 = await sb.from('settings').update(payload).eq('id', settingId);
    error = res2.error;
  }
  return !error;
}

window.saveAdminPremiumPrice = async function () {
  const input = document.getElementById('admin-prem-price-input');
  if (!input) return;
  const val = Number(input.value);
  if (!val || val < 1000) return;

  const isRu = typeof APP_STATE !== 'undefined' && APP_STATE.lang === 'ru';
  const ok = await updateAppSettingsRow({ premium_price_uzs: val });
  adminToast(
    ok ? (isRu ? 'Цена обновлена ✓' : 'Narx yangilandi ✓') : (isRu ? 'Ошибка сохранения' : 'Saqlashda xatolik'),
    !ok
  );
};

window.saveAdminFreeLimits = async function () {
  const swipes = Number(document.getElementById('admin-free-swipes-input')?.value || 3);
  const superL = Number(document.getElementById('admin-free-super-input')?.value || 1);
  const { swipeKey, superKey } = getFreeLimitValues();

  const isRu = typeof APP_STATE !== 'undefined' && APP_STATE.lang === 'ru';
  const ok = await updateAppSettingsRow({ [swipeKey]: swipes, [superKey]: superL });
  adminToast(
    ok ? (isRu ? 'Лимиты обновлены ✓' : 'Limitlar yangilandi ✓') : (isRu ? 'Ошибка сохранения' : 'Saqlashda xatolik'),
    !ok
  );
};

window.saveAdminPremiumLimits = async function () {
  const swipes = Number(document.getElementById('admin-prem-swipes-input')?.value || 30);
  const superL = Number(document.getElementById('admin-prem-super-input')?.value || 3);
  const { swipeKey, superKey } = getPremiumLimitValues();

  const isRu = typeof APP_STATE !== 'undefined' && APP_STATE.lang === 'ru';
  const ok = await updateAppSettingsRow({ [swipeKey]: swipes, [superKey]: superL });
  adminToast(
    ok
      ? (isRu ? 'Лимиты Premium обновлены ✓' : 'Premium limitlari yangilandi ✓')
      : (isRu ? 'Ошибка сохранения' : 'Saqlashda xatolik'),
    !ok
  );
};

window.saveAdminContacts = async function () {
  const phone = (document.getElementById('admin-phone-input')?.value || '').trim();
  const tg = (document.getElementById('admin-tg-input')?.value || '').trim();
  const phoneKey = getSettingKey(/phone|telefon|raqam/i, 'admin_phone', /telegram/i);
  const tgKey = getSettingKey(/telegram|tg/i, 'admin_telegram');

  const isRu = typeof APP_STATE !== 'undefined' && APP_STATE.lang === 'ru';
  const ok = await updateAppSettingsRow({ [phoneKey]: phone, [tgKey]: tg });
  adminToast(
    ok ? (isRu ? 'Контакты сохранены ✓' : 'Kontaktlar saqlandi ✓') : (isRu ? 'Ошибка сохранения' : 'Saqlashda xatolik'),
    !ok
  );
};

window.adminToggleVerified = async function (userId, currentlyVerified) {
  if (typeof sb === 'undefined') return;
  const isRu = typeof APP_STATE !== 'undefined' && APP_STATE.lang === 'ru';
  const nextVal = !currentlyVerified;

  const { error } = await sb
    .from('profiles')
    .update({ is_verified: nextVal })
    .eq('id', userId);

  if (!error) {
    const target = ADMIN_CACHE.users.find(u => u.id === userId);
    if (target) target.is_verified = nextVal;
    if (ADMIN_CACHE.userMap[userId]) ADMIN_CACHE.userMap[userId].is_verified = nextVal;
    if (typeof APP_STATE !== 'undefined' && APP_STATE.profile && APP_STATE.profile.id === userId) {
      APP_STATE.profile.is_verified = nextVal;
    }
    renderAdminUsersList();
    adminToast(
      nextVal
        ? (isRu ? 'Анкета подтверждена ✅' : 'Anketa tasdiqlandi ✅')
        : (isRu ? 'Подтверждение снято' : 'Tasdiqlash olib tashlandi')
    );
  } else {
    adminToast(error.message, true);
  }
};

window.adminTogglePremium = async function (userId, currentlyPrem) {
  if (typeof sb === 'undefined') return;
  const nextVal = !currentlyPrem;
  const startedAt = nextVal ? new Date().toISOString() : null;
  const until = nextVal ? new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString() : null;

  const { error } = await sb
    .from('profiles')
    .update({ is_premium: nextVal, premium_started_at: startedAt, premium_until: until })
    .eq('id', userId);

  if (!error) {
    const target = ADMIN_CACHE.users.find(u => u.id === userId);
    if (target) {
      target.is_premium = nextVal;
      target.premium_started_at = startedAt;
      target.premium_until = until;
    }
    if (ADMIN_CACHE.userMap[userId]) {
      ADMIN_CACHE.userMap[userId].is_premium = nextVal;
      ADMIN_CACHE.userMap[userId].premium_started_at = startedAt;
      ADMIN_CACHE.userMap[userId].premium_until = until;
    }
    if (typeof APP_STATE !== 'undefined' && APP_STATE.profile && APP_STATE.profile.id === userId) {
      APP_STATE.profile.is_premium = nextVal;
      APP_STATE.profile.premium_started_at = startedAt;
      APP_STATE.profile.premium_until = until;
    }
    await fetchAdminUserCounts();
    renderAdminDashboardBody();
  }
};

window.adminToggleBlock = async function (userId, currentlyBlocked) {
  if (typeof sb === 'undefined') return;
  const nextVal = !currentlyBlocked;
  const { error } = await sb.from('profiles').update({ is_blocked: nextVal }).eq('id', userId);

  if (!error) {
    const target = ADMIN_CACHE.users.find(u => u.id === userId);
    if (target) target.is_blocked = nextVal;
    if (ADMIN_CACHE.userMap[userId]) ADMIN_CACHE.userMap[userId].is_blocked = nextVal;
    await fetchAdminUserCounts();
    renderAdminDashboardBody();
  }
};

window.adminDeleteUser = async function (userId) {
  if (typeof sb === 'undefined') return;
  const isRu = typeof APP_STATE !== 'undefined' && APP_STATE.lang === 'ru';
  if (!confirm(isRu ? 'Удалить эту анкету навсегда?' : "Ushbu anketani butunlay o'chirmoqchimisiz?")) return;

  const { error } = await sb.from('profiles').delete().eq('id', userId);
  if (!error) {
    ADMIN_CACHE.users = ADMIN_CACHE.users.filter(u => u.id !== userId);
    delete ADMIN_CACHE.userMap[userId];
    await fetchAdminUserCounts();
    renderAdminDashboardBody();
  }
};

document.addEventListener('DOMContentLoaded', () => {
  hideTanishuvTopLimitBar();
  upgradeBaxtHeader();
  upgradeBaxtBottomNav();
  if (ensureAdminState()) {
    loadAdminDashboardData(false);
    checkAdminNewAlerts();
  } else {
    checkUserUnreadAdminReplies();
  }
});
window.addEventListener('load', () => {
  hideTanishuvTopLimitBar();
  upgradeBaxtHeader();
  upgradeBaxtBottomNav();
  if (!ensureAdminState()) {
    checkUserUnreadAdminReplies();
  }
});

if (!_userAdminReplyTimer) {
  _userAdminReplyTimer = setInterval(() => {
    if (!isCurrentUserAdmin()) {
      checkUserUnreadAdminReplies();
    }
  }, 8000);
}

if (!_adminAlertTimer) {
  _adminAlertTimer = setInterval(() => {
    if (isCurrentUserAdmin()) {
      checkAdminNewAlerts();
    }
  }, 15000);
}

let _adminBootTries = 0;
const _adminBootWatcher = setInterval(() => {
  _adminBootTries++;
  hideTanishuvTopLimitBar();
  upgradeBaxtHeader();
  upgradeBaxtBottomNav();
  if (ensureAdminState()) {
    if (typeof renderProfileTab === 'function' && document.getElementById('profile-summary-card')) {
      renderProfileTab();
    }
  } else {
    checkUserUnreadAdminReplies();
  }
  if (_adminBootTries > 40) {
    clearInterval(_adminBootWatcher);
  }
}, 500);
