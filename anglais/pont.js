// Le pont : hors de Claude, les personnages parlent grâce au compte OpenRouter de la personne.
// La clé reste dans ce navigateur (localStorage). Elle n'est jamais dans les fichiers du site.
window.PONT = (() => {
  const API = 'https://openrouter.ai/api/v1', MODEL = 'anthropic/claude-haiku-5.5', K = 'anglais.cle', V = 'anglais.pkce';
  const get = k => { try { return localStorage.getItem(k) || ''; } catch { return ''; } };
  const set = (k, v) => { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k); } catch { } };
  const b64 = u => btoa(String.fromCharCode(...u)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const home = () => location.origin + location.pathname;
  const err = code => Object.assign(new Error(code), { code });
  const codeOf = s => s === 401 || s === 403 ? 'bad_key' : s === 402 ? 'no_credit' : s === 429 ? 'rate_limited' : 'upstream_error';

  async function call(prompt, onText) {
    const key = get(K); if (!key) throw err('no_key');
    const ctl = new AbortController(); let tm; const alive = () => { clearTimeout(tm); tm = setTimeout(() => ctl.abort(), 45000); };
    const post = extra => fetch(API + '/chat/completions', { method: 'POST', signal: ctl.signal, headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json', 'X-Title': 'Anglais de terrain' }, body: JSON.stringify({ model: MODEL, stream: true, max_tokens: 6000, messages: [{ role: 'user', content: prompt }], ...extra }) });
    alive();
    try {
      let r = await post({ reasoning: { enabled: false } }); if (r.status === 400) r = await post({});
      if (!r.ok) throw err(codeOf(r.status));
      const rd = r.body.getReader(), dec = new TextDecoder(); let buf = '', text = '';
      for (; ;) {
        const { done, value } = await rd.read(); if (done) break; alive(); buf += dec.decode(value, { stream: true });
        let n; while ((n = buf.indexOf('\n')) >= 0) {
          const l = buf.slice(0, n).trim(); buf = buf.slice(n + 1); if (!l.startsWith('data:')) continue;
          const d = l.slice(5).trim(); if (d === '[DONE]') continue; let j; try { j = JSON.parse(d); } catch { continue; }
          const e = j.error || j.choices?.[0]?.error; if (e) throw err(codeOf(+e.code));
          const t = j.choices?.[0]?.delta?.content; if (t) { text += t; onText?.({ text }); }
        }
      }
      if (!text) throw err('upstream_error'); return { text };
    } catch (e) { throw e.code && typeof e.code === 'string' ? e : err('upstream_error'); } finally { clearTimeout(tm); }
  }
  const sample = (p, o = {}) => call(p, o.onText);
  sample.json = async p => { const { text } = await call(p); return JSON.parse(text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1)); };

  return {
    sample, linked: () => !!get(K), forget: () => set(K, ''),
    async link() { // aller chez OpenRouter pour donner son accord
      const v = b64(crypto.getRandomValues(new Uint8Array(48))), s = b64(crypto.getRandomValues(new Uint8Array(12)));
      const c = b64(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(v))));
      set(V, JSON.stringify({ v, s }));
      location.href = 'https://openrouter.ai/auth?' + new URLSearchParams({ callback_url: home(), code_challenge: c, code_challenge_method: 'S256', state: s, key_label: 'Anglais de terrain' });
    },
    async back() { // au retour : null si on ne revient pas d'OpenRouter, sinon vrai ou faux
      const q = new URLSearchParams(location.search), code = q.get('code'); if (!code) return null;
      history.replaceState(null, '', home() + location.hash); let p = null; try { p = JSON.parse(get(V)); } catch { } set(V, '');
      if (!p || q.get('state') !== p.s) return false;
      try {
        const r = await fetch(API + '/auth/keys', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code, code_verifier: p.v, code_challenge_method: 'S256' }) });
        const j = await r.json(); if (!r.ok || !j.key) return false; set(K, j.key); return true;
      } catch { return false; }
    },
    async paste(k) { // solution de secours : une clé collée à la main
      k = k.trim(); if (!/^sk-or-[\w-]{20,}$/.test(k)) return false;
      try { const r = await fetch(API + '/key', { headers: { Authorization: 'Bearer ' + k } }); if (!r.ok) return false; set(K, k); return true; } catch { return false; }
    },
    // la progression, compressée dans un lien
    async pack(s) { const z = new Response(new Blob([s]).stream().pipeThrough(new CompressionStream('deflate-raw'))), u = new Uint8Array(await z.arrayBuffer()); let t = ''; for (const x of u) t += String.fromCharCode(x); return home() + '#p=' + btoa(t).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); },
    async unpack() {
      const m = /^#p=([\w-]+)$/.exec(location.hash); if (!m) return null; history.replaceState(null, '', home());
      try { const u = Uint8Array.from(atob(m[1].replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)); const o = JSON.parse(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text()); return o && o.v && o.it && o.log ? o : null; } catch { return null; }
    }
  };
})();
