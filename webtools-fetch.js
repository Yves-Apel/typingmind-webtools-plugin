/*
 * TypingMind Web Tools – plugin function "webtools_fetch"
 * Sends the request to the user's own WebTools server (address and access
 * key come from the plugin settings in TypingMind).
 *
 * (c) 2026 Yves Apel. All rights reserved.
 */

async function webtoolsCall(action, payload, userSettings) {
  const base = String(userSettings.serverUrl || '').trim().replace(/\/+$/, '');
  const key = String(userSettings.accessKey || '').trim();
  if (!base || !key) {
    return { error: 'The WebTools plugin is not configured: server address or access key missing (plugin settings in TypingMind).' };
  }
  let res;
  try {
    res = await fetch(base + '/api/v1/' + action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + key },
      body: JSON.stringify(payload)
    });
  } catch (e) {
    return { error: 'The WebTools server could not be reached (' + (e && e.message ? e.message : 'network error') + '). Tell the user.' };
  }
  let data = null;
  try { data = await res.json(); } catch (e) { data = null; }
  if (!data) {
    return { error: 'The WebTools server sent an unreadable answer (HTTP ' + res.status + ').' };
  }
  return data;
}

async function webtools_fetch(params, userSettings) {
  const payload = { url: String(params.url || '') };
  const part = parseInt(params.part, 10);
  if (part > 1) {
    payload.part = part;
  }
  return await webtoolsCall('fetch', payload, userSettings);
}
