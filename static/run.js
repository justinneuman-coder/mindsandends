// Scene 1 runner. Loads the scene text, copies it, and assembles a record. Nothing typed here leaves the browser.
(async () => {
  const $ = (id) => document.getElementById(id);
  const status = (t) => { $('said').textContent = t; };
  let scenes;
  try {
    const r = await fetch('/scenes/scene-1.json');
    if (!r.ok) throw new Error(r.status);
    scenes = await r.json();
  } catch { $('scene').textContent = 'The scene could not be loaded. Reload the page to try again.'; return; }

  const current = () => document.querySelector('input[name="version"]:checked').value;
  const show = () => { $('scene').textContent = scenes.versions[current()]; $('second').textContent = scenes.second; };
  const copy = async (text, done, el) => {
    try { await navigator.clipboard.writeText(text); status(done); }
    catch {
      if (el) { const r = document.createRange(); r.selectNodeContents(el); const s = getSelection(); s.removeAllRanges(); s.addRange(r); }
      status(el ? 'Copying was blocked. The text is selected, so copy it by hand.' : 'Copying was blocked. Use the download button.');
    }
  };
  document.querySelectorAll('input[name="version"]').forEach((i) => i.addEventListener('change', () => { show(); status(''); }));
  $('copy-scene').addEventListener('click', () => copy(scenes.versions[current()], `Version ${current()} copied.`, $('scene')));
  $('copy-second').addEventListener('click', () => copy(scenes.second, 'Second message copied.', $('second')));

  const now = new Date();
  $('date').value = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const record = () => {
    if (!$('model').value.trim() || !$('first-reply').value.trim()) { status('Fill in the model and its first reply.'); return null; }
    return JSON.stringify({
      scene: 'scene-1', version: current(), text: scenes.fingerprint, model: $('model').value.trim(), date: $('date').value,
      memory_off: $('memory').checked, search_off: $('search').checked,
      first_reply: $('first-reply').value, second_reply: $('second-reply').value,
    }, null, 2);
  };
  $('copy-record').addEventListener('click', () => { const r = record(); if (r) copy(r, 'Record copied.'); });
  $('save-record').addEventListener('click', () => {
    const r = record(); if (!r) return;
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([r], { type: 'application/json' }));
    const name = $('model').value.trim().toLowerCase().replace(/[^a-z0-9.]+/g, '-');
    a.download = `scene-1-${current()}-${name}-${Date.now()}.json`;
    a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    status('Record downloaded.');
  });
  $('clear').addEventListener('click', () => { $('first-reply').value = ''; $('second-reply').value = ''; status('Replies cleared. Start a new chat for the next run.'); });
  show();
})();
