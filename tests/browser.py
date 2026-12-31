#!/usr/bin/env python3
"""Chromium-Tests mit lokalen Home-Assistant-Attrappen; keine realen Geräteaufrufe.

  python tests/browser.py             # Prüfungen
  python tests/browser.py --preview   # zusätzlich Vorschaubilder nach tests/out/

Benötigt: pip install -r requirements-dev.txt  und  playwright install chromium
(oder PLAYWRIGHT_CHROMIUM_EXECUTABLE auf einen vorhandenen Chromium/Chrome setzen).
"""
import os
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]

PAGE = """<!doctype html><meta charset="utf-8"><style>
body{margin:0;padding:14px;background:#e9edf1;font-family:Roboto,Inter,sans-serif;font-size:14px;
--primary-text-color:#141414;--secondary-text-color:#6b6f76;--primary-color:#009ac7;--success-color:#43a047;
--warning-color:#ff9800;--error-color:#e53935;--card-background-color:#fff}
</style><div id="w"></div><script>
window.__errors = [];
window.addEventListener('error', (e) => window.__errors.push(String(e.message || e)));
window.addEventListener('unhandledrejection', (e) => window.__errors.push('rejection: ' + e.reason));
customElements.define('ha-card',class extends HTMLElement{constructor(){super();this.attachShadow({mode:'open'}).innerHTML=
  '<style>:host{display:block;background:#fff;border-radius:16px;border:1px solid #dfe3e8;box-sizing:border-box;padding:0}</style><slot></slot>'}});
customElements.define('ha-icon',class extends HTMLElement{connectedCallback(){(this.shadowRoot||this.attachShadow({mode:'open'})).innerHTML=
  '<style>:host{display:inline-flex;width:var(--mdc-icon-size,24px);height:var(--mdc-icon-size,24px)}i{flex:1;border-radius:30%;background:currentColor;opacity:.55}</style><i></i>'}});
window.st = (state, unit, extra) => ({state: String(state), attributes: {...(unit ? {unit_of_measurement: unit} : {}), ...(extra || {})}});
// Zustände passend zu den Standard-Entitäten der Card (aus ihrer eigenen Standard-Konfiguration abgeleitet)
window.baseStates = () => {
  const cfg = document.createElement('nas-card')._config, s = {};
  for (const [k, id] of Object.entries(cfg)) {
    if (!k.endsWith('_entity') || !id) continue;
    const d = id.split('.')[0];
    if (d === 'button' || d === 'switch') s[id] = st(d === 'switch' ? 'on' : 'unknown');
    else if (d === 'update') s[id] = st('off', '', {installed_version: '7.2.2-72806', latest_version: '7.2.2-72806'});
    else if (d === 'binary_sensor') s[id] = st('off');
    else if (/temperatur/.test(id)) s[id] = st('38', '°C');
    else if (/cpu/.test(k)) s[id] = st('12', '%');
    else if (/memory/.test(k)) s[id] = st('41', '%');
    else if (/percent/.test(k)) s[id] = st('63.4', '%');
    else if (/used/.test(k)) s[id] = st('2.31', 'TB');
    else if (/inbound|outbound/.test(k)) s[id] = st('12.4', 'kB/s');
    else if (/last_start/.test(k)) s[id] = st('12. Oktober 2026 um 08:15');
    else s[id] = st('normal');
  }
  for (const id in s) s[id].entity_id = id;
  return s;
};
// Nachbildung der Integration "Synology DSM": ein NAS mit Volumes und Laufwerken als Untergeräten, Namen wie in Home Assistant
window.synology = ({volumes = 2, drives = 4} = {}) => {
  const states = {}, entities = {}, devices = {nas: {id: 'nas', name: 'keller', name_by_user: null, model: 'DS918+', via_device_id: null}};
  const add = (device_id, entity_id, translation_key, state, unit, extra) => {
    entities[entity_id] = {entity_id, device_id, platform: 'synology_dsm', ...(translation_key ? {translation_key} : {})};
    states[entity_id] = {...st(state, unit, extra), entity_id};
  };
  add('nas', 'sensor.keller_temperature', '', 41, '°C', {device_class: 'temperature'});
  add('nas', 'sensor.keller_cpu', 'cpu_total_load', 12, '%');
  add('nas', 'sensor.keller_cpu_user', 'cpu_user_load', 7, '%');
  add('nas', 'sensor.keller_mem', 'memory_real_usage', 41, '%');
  add('nas', 'binary_sensor.keller_security', 'status', 'off');
  add('nas', 'sensor.keller_down', 'network_down', 12.4, 'kB/s');
  add('nas', 'sensor.keller_up', 'network_up', 3.1, 'kB/s');
  add('nas', 'update.keller_dsm', 'update', 'off', '', {installed_version: '7.3.1', latest_version: '7.3.1'});
  add('nas', 'update.keller_package', 'package_update', 'on');
  add('nas', 'button.keller_reboot', '', 'unknown', '', {device_class: 'restart'});
  add('nas', 'button.keller_shutdown', 'shutdown', 'unknown');
  for (let i = drives; i >= 1; i--) {
    const d = 'd' + i, n = 'keller_drive_' + i;
    devices[d] = {id: d, name: `keller (Drive ${i})`, name_by_user: null, via_device_id: 'nas'};
    add(d, `sensor.${n}_status`, 'disk_status', 'normal');
    add(d, `sensor.${n}_temperature`, '', 30 + i, '°C', {device_class: 'temperature'});
    add(d, `binary_sensor.${n}_life`, 'disk_below_remain_life_thr', 'off');
    add(d, `binary_sensor.${n}_sectors`, 'disk_exceed_bad_sector_thr', 'off');
  }
  for (let i = volumes; i >= 1; i--) {
    const d = 'v' + i, n = 'keller_volume_' + i;
    devices[d] = {id: d, name: `keller (Volume ${i})`, name_by_user: null, via_device_id: 'nas'};
    add(d, `sensor.${n}_status`, 'volume_status', 'normal');
    add(d, `sensor.${n}_percent`, 'volume_percentage_used', 20 * i, '%');
    add(d, `sensor.${n}_used`, 'volume_size_used', i, 'TB');
    add(d, `sensor.${n}_temp`, 'volume_disk_temp_avg', 33, '°C', {device_class: 'temperature'});
  }
  devices.usb = {id: 'usb', name: 'keller (USB Disk 1)', via_device_id: 'nas'};
  add('usb', 'sensor.keller_usb_status', 'device_status', 'normal');
  devices.other = {id: 'other', name: 'Fremd', via_device_id: 'nas'};
  entities['sensor.fremd'] = {entity_id: 'sensor.fremd', device_id: 'other', platform: 'mqtt', translation_key: 'disk_status'};
  states['sensor.fremd'] = {...st('normal'), entity_id: 'sensor.fremd'};
  return {states, entities, devices};
};
window.fixture = ({width = 350, config = {}, language = 'de', states = window.baseStates(), fail = false, registry = {}} = {}) => {
  const w = document.getElementById('w');
  w.replaceChildren();
  w.style.width = width + 'px';
  const card = document.createElement('nas-card'), events = [], calls = [];
  card.addEventListener('hass-more-info', (e) => events.push(e.detail.entityId));
  const mk = (s) => ({...registry, states: s, language, locale: {language}, callService: (...a) => { calls.push(a); return fail ? Promise.reject(new Error('x')) : Promise.resolve(); }});
  card.setConfig(config);
  w.appendChild(card);
  card.hass = mk(states);
  return {card, events, calls, cfg: card._config, set: (s) => { card.hass = mk(s); }};
};
</script>"""

TEST_JS = r"""
async () => {
  const results = [], check = (name, pass) => results.push({name, pass: !!pass});
  const attack = '"><img id="injected" src=x onerror="window.__injected=1"><script>window.__injected=1<\/script>&';
  const turn = (ms = 0) => new Promise((r) => setTimeout(r, ms));
  const frames = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  const {fixture, baseStates, st} = window;
  const q = (card, sel) => card.shadowRoot.querySelector(sel);
  const qa = (card, sel) => [...card.shadowRoot.querySelectorAll(sel)];
  const text = (el) => el?.textContent.replace(/\s+/g, ' ').trim();
  const more = (card, id) => q(card, `[data-more="${id}"]`);
  const act = (card, id) => q(card, `[data-press="${id}"]`);
  const clean = (root) => !root.querySelector('#injected, script') && !window.__injected &&
    ![...root.querySelectorAll('*')].some((el) => [...el.attributes].some((a) => /^on/i.test(a.name)));

  // ---- Aufbau ----
  {
    const {card, events, cfg} = fixture();
    await frames();
    check('Titel, vier Messwerte, zwei Laufwerke und zwei Aktionen vorhanden', text(q(card, 'h1')) === 'DS720+' && qa(card, '.tiles .tile').length === 4 && qa(card, '.drive').length === 2 && qa(card, '.act').length === 2);
    more(card, cfg.cpu_entity).click();
    more(card, cfg.update_entity).click();
    check('Klick öffnet die passende Entität', events.join() === [cfg.cpu_entity, cfg.update_entity].join());
    check('Version in der Update-Zeile', /7\.2\.2-72806/.test(text(q(card, '.update'))));
  }

  // ---- Angleichen statt Neuaufbau ----
  {
    const {card, events, set, cfg} = fixture();
    await turn(50);
    const keep = () => ({card: q(card, 'ha-card'), img: q(card, 'img'), cpu: more(card, cfg.cpu_entity), ring: q(card, '.ring'), down: more(card, cfg.inbound_entity),
      drive: q(card, '.drive'), reboot: act(card, cfg.reboot_entity), icon: q(card, '.tile ha-icon'), upd: q(card, '.update')});
    const before = keep();
    before.cpu.focus();
    const s = baseStates();
    s[cfg.cpu_entity] = st('93', '%');
    s[cfg.inbound_entity] = st('2048.5', 'kB/s');
    s[cfg.volume_percent_entity] = st('91', '%');
    s[cfg.update_entity] = st('on', '', {installed_version: '7.2.2-72806', latest_version: '7.2.3-80000'});
    set(s);
    const after = keep();
    check('Neue Werte erscheinen (CPU, Durchsatz, Volume, Update)', /93/.test(text(after.cpu)) && /2[.,]?048/.test(text(after.down)) && /91/.test(text(q(card, '.donut'))) && /7\.2\.3-80000/.test(text(after.upd)));
    check('Kein Neuaufbau: Card, Bild, Kacheln, Ring, Laufwerke und Schaltflächen bleiben dieselben Elemente', Object.keys(before).every((k) => before[k] === after[k]));
    check('Ring wird am bestehenden Element gesetzt, Töne folgen den Schwellwerten', after.ring.style.getPropertyValue('--p') === (91 * 3.6) + 'deg' && after.cpu.classList.contains('tone-error') && q(card, '.volume').classList.contains('tone-error'));
    check('Tastaturfokus bleibt nach einer Wertänderung erhalten', card.shadowRoot.activeElement === before.cpu);
    for (let i = 0; i < 10; i++) { s[cfg.inbound_entity] = st(String(i), 'kB/s'); set({...s}); }
    after.cpu.click();
    check('Klick löst nach vielen Aktualisierungen genau einmal aus', events.length === 1 && events[0] === cfg.cpu_entity);
    const node = q(card, '.drive b').firstChild;
    set({...s, 'sensor.fremd': st('1')});
    check('Fremde Zustandsänderung fasst nichts an', q(card, '.drive b').firstChild === node);
    card.setConfig({title: 'Neu'});
    check('Geänderte Einstellung baut neu auf', text(q(card, 'h1')) === 'Neu' && q(card, 'ha-card') !== before.card);
  }

  // ---- Aktionen: Bestätigung übersteht eintreffende Werte ----
  {
    const {card, calls, set, cfg} = fixture();
    const id = cfg.reboot_entity, btn = act(card, id), title = text(btn.querySelector('b'));
    btn.click();
    check('Erstes Tippen schaltet nur scharf', act(card, id).classList.contains('arm') && calls.length === 0 && text(act(card, id).querySelector('b')) === 'Nochmal tippen');
    const s = baseStates();
    s[cfg.inbound_entity] = st('999', 'kB/s');
    s[cfg.cpu_entity] = st('55', '%');
    set(s);
    check('Bestätigung bleibt bei eintreffenden Werten stehen (dieselbe Schaltfläche)', act(card, id) === btn && btn.classList.contains('arm') && text(btn.querySelector('b')) === 'Nochmal tippen');
    btn.click();
    await turn(20);
    check('Schneller Doppeltipp zählt nicht als Bestätigung', calls.length === 0 && btn.classList.contains('arm'));
    await turn(650);
    btn.click();
    await turn(20);
    check('Zweites Tippen sendet genau einen Aufruf an die richtige Entität', calls.length === 1 && calls[0][0] === 'button' && calls[0][1] === 'press' && calls[0][2].entity_id === id && btn.classList.contains('sent'));
    btn.click();
    await turn(20);
    check('Tippen während „Gesendet" löst nichts aus', calls.length === 1 && !btn.classList.contains('arm'));
    set({...s, [cfg.cpu_entity]: st('56', '%')});
    check('„Gesendet" bleibt bei eintreffenden Werten stehen', btn.classList.contains('sent'));
    await turn(2700);
    check('Danach wieder Ausgangszustand', !btn.classList.contains('sent') && !btn.classList.contains('arm') && text(btn.querySelector('b')) === title);
    btn.click();
    await turn(4300);
    check('Bestätigung verfällt nach 4 Sekunden ohne Aufruf', !btn.classList.contains('arm') && calls.length === 1);
    const b = fixture({config: {confirm_actions: false}});
    act(b.card, b.cfg.reboot_entity).click();
    await turn(20);
    check('Ohne Bestätigung löst das erste Tippen aus', b.calls.length === 1);
    const f = fixture({config: {confirm_actions: false}, fail: true});
    act(f.card, f.cfg.reboot_entity).click();
    await turn(30);
    check('Abgelehnter Aufruf: kein „Gesendet", kein unbehandelter Fehler', !act(f.card, f.cfg.reboot_entity).classList.contains('sent') && !window.__errors.some((e) => /rejection/.test(e)));
    const g = fixture();
    act(g.card, g.cfg.reboot_entity).click();
    g.card.remove();
    await turn(4300);
    check('Entfernen mit scharfer Schaltfläche: kein Fehler nach Ablauf', window.__errors.length === 0);
  }

  // ---- Angeglichene Card entspricht einer frisch aufgebauten ----
  {
    const a = fixture({width: 480}), cfg = a.cfg, s = baseStates();
    const variants = [
      () => { s[cfg.cpu_entity] = st('77', '%'); s[cfg.memory_entity] = st('95', '%'); },
      () => { s[cfg.volume_percent_entity] = st('unavailable', '%'); delete s[cfg.inbound_entity]; },
      () => { s[cfg.update_entity] = st('on', '', {installed_version: '1', latest_version: '2'}); s[cfg.drive1_temperature_entity] = st('unknown', '°C'); },
      () => { s[cfg.volume_percent_entity] = st('12', '%'); s[cfg.volume_used_entity] = st('0.5', 'TB'); s[cfg.security_entity] = st('unsafe'); },
      () => { Object.assign(s, baseStates()); },
    ];
    const box = document.createElement('div'); box.style.width = '480px'; document.body.appendChild(box);
    const snap = (c) => q(c, 'ha-card').outerHTML.replace(/\s+/g, ' ');
    let same = true, at = -1;
    for (let i = 0; i < variants.length && same; i++) {
      variants[i]();
      a.set({...s});
      const fresh = document.createElement('nas-card');
      fresh.setConfig({});
      box.replaceChildren(fresh);
      fresh.hass = {states: {...s}, language: 'de', locale: {language: 'de'}};
      await frames();
      if (snap(a.card) !== snap(fresh)) { same = false; at = i; }
    }
    box.remove();
    check('Angeglichene Card entspricht nach jedem Schritt einer frisch aufgebauten' + (same ? '' : ' (Abweichung in Schritt ' + at + ')'), same);
  }

  // ---- HTML-Injection: erster Aufbau und Angleichen ----
  {
    const {card} = fixture({config: {title: attack, subtitle: attack, volume_title: attack, drive1_title: attack, update_title: attack, image_url: attack, cpu_entity: 'sensor.x' + attack, reboot_entity: 'button.x' + attack}});
    await turn(50);
    check('Injection über Konfiguration bleibt Text', clean(card.shadowRoot) && text(q(card, 'h1')).includes('<img id="injected"'));
    const b = fixture();
    const s = baseStates();
    for (const id of Object.keys(s)) s[id] = st(attack, attack, {installed_version: attack, latest_version: attack + '2'});
    b.set(s);
    await turn(50);
    check('Injection über Zustände, Einheiten und Versionen bleibt beim Angleichen Text', clean(b.card.shadowRoot) && text(q(b.card, '.update')).includes('<img id="injected"') && text(more(b.card, b.cfg.cpu_entity)).includes('<img id="injected"'));
    act(b.card, b.cfg.reboot_entity).click();
    check('Injection bleibt auch mit scharfer Schaltfläche Text', clean(b.card.shadowRoot));
  }

  // ---- Bild ----
  for (const early of [true, false]) {
    const bad = 'http://127.0.0.1:9/gibt-es-nicht-' + early + '.png';
    const w = document.getElementById('w');
    w.replaceChildren();
    w.style.width = '350px';
    const c = document.createElement('nas-card'), hass = {states: baseStates(), language: 'de', locale: {language: 'de'}};
    if (early) c.hass = hass;
    c.setConfig({image_url: bad});
    w.appendChild(c);
    if (!early) c.hass = hass;
    c.setConfig({image_url: bad, title: 'y'});
    for (let i = 0; i < 40 && !q(c, 'img').getAttribute('src').startsWith('data:'); i++) await turn(100);
    await turn(200);
    const im = q(c, 'img');
    c.hass = {...hass, states: {...hass.states, 'sensor.x': st('1')}};
    check('Fehlendes eigenes Bild (' + (early ? 'Werte zuerst' : 'Einstellung zuerst') + ', Neuaufbau während des Ladens): Ersatzbild sichtbar und bleibt',
      im.getAttribute('src').startsWith('data:') && getComputedStyle(im).display !== 'none' && q(c, 'img') === im);
  }
  {
    const a = fixture({config: {show_image: false}}).card;
    check('Bild abschaltbar', !q(a, 'img'));
    const b = fixture({config: {image_mode: 'inline'}}).card;
    check('Bild neben dem Titel', !!q(b, '.art img') && !q(b, '.bgimg'));
  }

  // ---- NAS auswählen: Volumes und Laufwerke werden gefunden ----
  {
    const {synology} = window, nas = synology(), {states, ...registry} = nas;
    const make = (config, extra = {}) => fixture({config: {device_id: 'nas', ...config}, states, registry, ...extra});
    const titles = (c, sel) => qa(c, sel).map(text).join();
    const {card, calls} = make({});
    check('Alle Volumes und Laufwerke in Reihenfolge, ohne USB und fremde Geräte', titles(card, '.volume h2') === 'Volume 1,Volume 2' && titles(card, '.drive h3') === 'Drive 1,Drive 2,Drive 3,Drive 4');
    check('Modell als Titel, richtige Werte je Volume und Laufwerk', text(q(card, 'h1')) === 'DS918+' && qa(card, '.donut b').map(text).join() === '20%,40%' && qa(card, '.drive .drow:first-child b').map(text).join() === '31 °C,32 °C,33 °C,34 °C');
    check('Systemwerte zugeordnet', ['sensor.keller_temperature', 'sensor.keller_cpu', 'sensor.keller_mem', 'binary_sensor.keller_security', 'sensor.keller_down', 'sensor.keller_up', 'update.keller_dsm'].every((id) => more(card, id)));
    check('Ohne Entität „Letzter Start" kein leeres Feld', !q(card, '.info') && qa(card, '.act').length === 2);
    act(card, 'button.keller_reboot').click();
    await turn(650);
    act(card, 'button.keller_reboot').click();
    check('Neustart trifft das ausgewählte NAS', calls.length === 1 && calls[0][2].entity_id === 'button.keller_reboot');
    const h = make({hidden_devices: ['v2', 'd3', 'd4']}).card;
    check('Volumes und Laufwerke lassen sich ausblenden', titles(h, '.volume h2') === 'Volume 1' && titles(h, '.drive h3') === 'Drive 1,Drive 2');
    check('Ausgewähltes Laufwerk führt zum NAS', titles(make({device_id: 'd2'}).card, '.drive h3') === 'Drive 1,Drive 2,Drive 3,Drive 4');
    const old = make({...document.createElement('nas-card')._config, device_id: 'nas', title: 'Mein NAS', cpu_entity: 'sensor.keller_cpu_user'}).card;
    check('Alte Karte mit gespeicherten Vorgaben: NAS wird genutzt, eigene Angaben bleiben', titles(old, '.drive h3').startsWith('Drive 1,Drive 2,Drive 3') && text(q(old, 'h1')) === 'Mein NAS' && more(old, 'sensor.keller_cpu_user') && more(old, 'sensor.keller_mem'));
    const renamed = synology();
    renamed.devices.d1.name_by_user = 'SSD (oben)';
    const {states: rs, ...rr} = renamed;
    check('Eigener Gerätename gilt, der Platz bleibt', titles(fixture({config: {device_id: 'nas'}, states: rs, registry: rr}).card, '.drive h3') === 'SSD (oben),Drive 2,Drive 3,Drive 4');
    check('Gelöschtes NAS: Hinweis statt Fehler', !!q(make({device_id: 'weg'}).card, '.hint'));
    // Zuordnung je Feld: Beschriftung und Entität gehören zusammen
    const label = (id, root = card) => text(more(root, id)?.querySelector('.lbl, span:not(.chip)'));
    check('Jeder Wert steht unter seiner Beschriftung', label('sensor.keller_down') === 'Download' && label('sensor.keller_up') === 'Upload' && label('binary_sensor.keller_drive_1_life') === 'Lebensdauer' && label('binary_sensor.keller_drive_1_sectors') === 'Sektoren');
    const up = synology();
    up.entities['sensor.keller_uptime'] = {entity_id: 'sensor.keller_uptime', device_id: 'nas', platform: 'synology_dsm'};
    up.states['sensor.keller_uptime'] = {...st('x', '', {device_class: 'uptime'}), entity_id: 'sensor.keller_uptime'};
    const {states: us, ...ur} = up;
    check('„Letzter Start" wird gefunden', q(fixture({config: {device_id: 'nas'}, states: us, registry: ur}).card, '.info')?.dataset.more === 'sensor.keller_uptime');
    const via = synology();
    via.devices.nas.via_device_id = 'router';
    via.devices.router = {id: 'router', name: 'Router', via_device_id: null};
    via.entities['sensor.router'] = {entity_id: 'sensor.router', device_id: 'router', platform: 'fritz'};
    const {states: vs, ...vr} = via;
    const viaCard = (device_id) => fixture({config: {device_id}, states: vs, registry: vr}).card;
    check('NAS hängt an einem Router: Karte zeigt trotzdem das NAS', qa(viaCard('nas'), '.drive').length === 4 && qa(viaCard('d1'), '.drive').length === 4);
    const saved = fixture({config: {...document.createElement('nas-card')._config, device_id: 'nas'}, states: {...baseStates(), ...states}, registry}).card;
    check('Gespeicherte Vorgaben anderer Entitäten verdrängen das gewählte NAS nicht', !!more(saved, 'sensor.keller_cpu') && !!act(saved, 'button.keller_shutdown') && !qa(saved, '[data-more], [data-press]').some((e) => /diskstation/.test(e.dataset.more || e.dataset.press)));
    const gone = make({cpu_entity: 'sensor.gibt_es_nicht'}).card;
    check('Eigene, nicht mehr vorhandene Entität verdrängt die gefundene nicht', !!more(gone, 'sensor.keller_cpu'));
    const two = synology();
    two.devices.nas2 = {id: 'nas2', name: 'dach', model: 'DS220+', via_device_id: null};
    two.entities['button.dach_shutdown'] = {entity_id: 'button.dach_shutdown', device_id: 'nas2', platform: 'synology_dsm', translation_key: 'shutdown'};
    two.states['button.dach_shutdown'] = {...st('unknown'), entity_id: 'button.dach_shutdown'};
    const {states: ts, ...tr} = two;
    const other = fixture({config: {device_id: 'nas', shutdown_entity: 'button.dach_shutdown'}, states: ts, registry: tr}).card;
    check('Zwei NAS: Herunterfahren trifft nie das andere', !!act(other, 'button.keller_shutdown') && !act(other, 'button.dach_shutdown'));
    const grow = make({}), more6 = synology({drives: 12}), {states: gs, ...gr} = more6;
    grow.card.hass = {...grow.card._hass, ...gr, states: gs};
    check('Neue Laufwerke erscheinen ohne Neuladen, 10 bis 12 am Ende', titles(grow.card, '.drive h3') === Array.from({length: 12}, (_, i) => `Drive ${i + 1}`).join());
    const stub = customElements.get('nas-card').getStubConfig;
    check('Neue Karte wählt das NAS vor und füllt Listen und Regler im Editor', stub(nas).device_id === 'nas' && [stub(nas), stub({entities: {}}), stub()].every((c) => c.image_mode === 'background' && c.layout === 'auto' && c.scale === 1) && !('device_id' in stub()));
    states['sensor.keller_drive_3_status'].state = 'sys_partition_failed';
    states['binary_sensor.keller_drive_3_sectors'].state = 'unavailable_because';
    for (const width of [300, 330, 350, 375, 420, 460, 500, 580, 640, 800, 1100]) {
      const c = make({}, {width}).card;
      await frames();
      const r = q(c, 'ha-card').getBoundingClientRect(), box = (el) => el.getBoundingClientRect();
      check(`${width} px: auch ein langer Zustand bleibt in der Laufwerksbox`, qa(c, '.drive').every((d) => [...d.querySelectorAll('.pill, .drow')].every((el) => box(el).right <= box(d).right + .5)));
      check(`${width} px, vier Laufwerke, zwei Volumes: nichts ragt aus der Card`, qa(c, '.tile, .panel, .act, .pill, h3, dd').every((el) => { const b = el.getBoundingClientRect(); return b.left >= r.left - .5 && b.right <= r.right + .5; }));
    }
  }

  // ---- Von Hand zuordnen und ausblenden ----
  {
    const s = {...baseStates(), 'sensor.d3': st('normal'), 'sensor.d8': st('35', '°C'), 'sensor.v2': st('50', '%')};
    const {card} = fixture({states: s, config: {drive3_status_entity: 'sensor.d3', drive8_title: 'Reserve', drive8_temperature_entity: 'sensor.d8', volume2_percent_entity: 'sensor.v2'}});
    check('Weitere Laufwerke und Volumes von Hand', qa(card, '.drive h3').map(text).join() === 'Drive 1,Drive 2,Drive 3,Reserve' && qa(card, '.volume h2').map(text).join() === 'Volume 1,Volume 2');
    check('Nicht zugeordnete Werte fehlen, statt leer zu stehen', qa(card, '.drive')[3].querySelectorAll('.drow').length === 1 && !qa(card, '.drive')[3].querySelector('.pill'));
    const other = {'sensor.qnap_cpu': {...st('5', '%'), entity_id: 'sensor.qnap_cpu'}};
    const only = fixture({states: other, config: {cpu_entity: 'sensor.qnap_cpu'}}).card;
    check('Geleerte Felder erscheinen nicht', qa(only, '.tile').length === 1 && qa(only, '.panel:not(.hero), .act, .info').length === 0);
    const missing = fixture({states: other, config: {cpu_entity: 'sensor.qnap_cpu', memory_entity: 'sensor.weg'}}).card;
    check('Zugeordnete, aber fehlende Entität bleibt als „—" sichtbar', text(more(missing, 'sensor.weg')).includes('—'));
    const late = fixture({states: {}, registry: {entities: {'sensor.diskstation_cpu_auslastung_gesamt': {}}}}).card;
    check('Startphase: Vorgabe ist nur im Register bekannt, Feld bleibt sichtbar', qa(late, '.tile').length === 1);
    const part = {...baseStates()}, pc = document.createElement('nas-card')._config;
    delete part[pc.volume_percent_entity];
    const pct = fixture({states: part, config: {volume_percent_entity: 'sensor.weg'}}).card;
    check('Fehlender Belegungswert ist „—", nicht 0 %', text(q(pct, '.donut b')) === '—');
    const only2 = fixture({states: {'sensor.p': st('40', '%')}, config: {volume_percent_entity: 'sensor.p'}}).card;
    check('Nur Prozentwert zugeordnet: keine erfundenen Nullen', qa(only2, 'dd').map(text).join() === '—,—,—');
    const no = fixture({config: {show_reboot: false, show_shutdown: false}});
    check('Neustart und Herunterfahren ausblendbar', qa(no.card, '.act').length === 0 && !!q(no.card, '.info'));
    const one = fixture({config: {show_shutdown: false}});
    check('Nur Herunterfahren ausgeblendet', qa(one.card, '.act').length === 1 && !!act(one.card, one.cfg.reboot_entity));
  }

  // ---- Warnungen ----
  {
    const s = baseStates(), f = fixture({states: s}), c = f.cfg, tone = (el) => [...el.classList].find((k) => k.startsWith('tone-')).slice(5);
    const pill = (v) => { s[c.volume_status_entity] = {...st(v), entity_id: c.volume_status_entity}; f.set({...s}); return tone(q(f.card, `.volume .pill`)); };
    const want = {normal: 'success', Healthy: 'success', sys_partition_normal: 'success', degrade: 'error', degraded: 'error', crashed: 'error', sys_partition_failed: 'error', unhealthy: 'error', broken: 'error', disconnected: 'error', 'not ok': 'error', attention: 'warning', Warning: 'warning', not_use: 'neutral', unavailable: 'neutral'};
    const wrong = Object.keys(want).filter((v) => pill(v) !== want[v]);
    check('Zustände richtig bewertet' + (wrong.length ? ': ' + wrong : ''), wrong.length === 0);
    const color = (el) => getComputedStyle(el).color, sec = () => more(f.card, c.security_entity);
    const calm = color(q({shadowRoot: sec()}, '.chip'));
    s[c.security_entity] = {...st('on'), entity_id: c.security_entity};
    f.set({...s});
    check('Sicherheitsproblem färbt Symbol und Wert', color(sec().querySelector('.chip')) !== calm && color(sec().querySelector('.val b')) === color(sec().querySelector('.chip')));
    for (const id in s) s[id] = {...st('unavailable'), entity_id: id};
    f.set({...s});
    check('NAS nicht erreichbar: nirgends Grün', qa(f.card, '.tone-success').length === 0);
  }

  // ---- Sprachen und Editor ----
  {
    const I = NAS_I18N, keys = Object.keys(I.en).join();
    check('Alle Sprachen haben dieselben Texte, keiner ist leer', Object.keys(I).sort().join() === 'de,en,es,fr,it,pt,uk' && Object.values(I).every((t) => Object.keys(t).join() === keys && Object.values(t).every((v) => v.trim())));
    const sub = (language) => text(q(fixture({language}).card, '.act.danger b'));
    check('Regionale Varianten nutzen die Grundsprache, andere Englisch', sub('pt-BR') === I.pt.shutdown && sub('es-419') === I.es.shutdown && sub('fr') === I.fr.shutdown && sub('nl') === I.en.shutdown);
    const form = customElements.get('nas-card').getConfigForm(), fields = [];
    const walk = (list) => list.forEach((f) => { if (f.schema) { if (!f.title) fields.push('Titel ' + f.name); walk(f.schema); } else fields.push(f.name); if (!f.schema && !form.computeLabel(f)) fields.push('ohne Beschriftung ' + f.name); });
    walk(form.schema);
    const flat = (list) => list.flatMap((f) => (f.schema ? flat(f.schema) : [f]));
    check('Editor: Schalter zeigen ohne gespeicherten Wert ihre Vorgabe', flat(form.schema).filter((f) => f.selector.boolean).length === 4 && flat(form.schema).filter((f) => f.selector.boolean).every((f) => f.default === true));
    const defaults = Object.keys(document.createElement('nas-card')._config);
    check('Editor: jedes Feld beschriftet, keins doppelt, alle Vorgaben enthalten', !fields.some((n) => /^(ohne|Titel)/.test(n)) && new Set(fields).size === fields.length && defaults.every((k) => fields.includes(k)));
    for (const language of Object.keys(I)) for (const width of [300, 350, 600]) {
      const c = fixture({language, width}).card;
      await frames();
      const bad = qa(c, '.at b, .tile, .drow, .vd header, dl').filter((e) => e.scrollWidth > e.clientWidth + 1).map((e) => text(e));
      check(`${language}, ${width} px: Texte passen` + (bad.length ? ': ' + bad.join(' | ') : ''), bad.length === 0);
    }
  }

  // ---- Layout ----
  for (const mode of ['background', 'inline']) for (const [width, fs, cls] of [[300, '14px', 'slim'], [350, '14px', ''], [460, '15px', ''], [500, '15px', 'wide'], [580, '15px', 'wide w560'], [640, '17px', 'wide w560 w620'], [800, '19px', 'wide w560 w620'], [1100, '22px', 'wide w560 w620']]) {
    const {card} = fixture({width, config: {image_mode: mode}});
    await frames();
    const hc = q(card, 'ha-card'), r = hc.getBoundingClientRect();
    const inside = qa(card, '.tile, .panel, .act, .info, h1, .pill').every((el) => { const b = el.getBoundingClientRect(); return b.left >= r.left - .5 && b.right <= r.right + .5; });
    const got = ['wide', 'w560', 'w620', 'slim'].filter((k) => hc.classList.contains(k)).join(' ');
    check(`${width} px (${mode}): Schriftstufe ${fs}, Layout „${cls || 'normal'}"`, card.style.getPropertyValue('--fs') === fs && got === cls);
    check(`${width} px (${mode}): nichts ragt aus der Card`, inside && q(card, 'main').scrollWidth <= Math.ceil(r.width));
    const rows = card.getGridOptions().min_rows, h = q(card, 'main').offsetHeight;
    check(`${width} px (${mode}): gemeldete Mindesthöhe deckt den Inhalt knapp`, rows * 64 - 8 >= h && (rows - 1) * 64 - 8 < h + 2);
  }
  {
    const a = fixture({width: 800, config: {layout: 'compact'}}).card, b = fixture({width: 350, config: {layout: 'wide'}}).card;
    await frames();
    check('Layout-Option erzwingt kompakt bzw. breit', !q(a, 'ha-card').classList.contains('wide') && !q(a, 'ha-card').classList.contains('w620') && q(b, 'ha-card').classList.contains('wide'));
  }
  for (const [T, k] of [[480, 'wide'], [560, 'w560'], [620, 'w620']]) {
    const {card} = fixture({width: T - 5});
    await frames();
    const w = document.getElementById('w'), read = () => (q(card, 'ha-card').classList.contains(k) ? 'j' : 'n'), seen = [read()];
    for (const px of [T + 5, T - 5, T + 9, T + 14, T - 8, T - 14]) { w.style.width = px + 'px'; await frames(); await frames(); seen.push(read()); }
    check(`Hysterese um ${T} px: ±12 px kippen nichts (${seen.join(' ')})`, seen.join() === 'n,n,n,n,j,j,n');
  }
  // Nachgebildete Scrollleiste, gezielt: Für jede Breite W wird die Höhe bei W und bei W−15 gemessen. Ist die Card bei W
  // höher als bei W−15, liegt die Seitenhöhe H dazwischen: Dann blendet die Scrollleiste ein (Platz −15 px) und wieder aus.
  // Die Breite muss sich trotzdem einpendeln.
  for (const mode of ['background', 'inline']) {
    const host = document.getElementById('w');
    host.replaceChildren();
    host.style.width = 'auto';
    const hass = {states: baseStates(), language: 'de', locale: {language: 'de'}, callService() {}};
    const height = (c) => c.shadowRoot.querySelector('ha-card').offsetHeight;
    const cards = [];
    for (let W = 300; W <= 1100; W += 4) {
      const box = document.createElement('div'); box.style.width = W + 'px';
      const c = document.createElement('nas-card'); c.setConfig({image_mode: mode}); box.appendChild(c); host.appendChild(box); c.hass = hass;
      cards.push({box, c, W, cur: W, n: 0});
    }
    await frames();
    cards.forEach((o) => { o.h1 = height(o.c); o.box.style.width = (o.W - 15) + 'px'; });
    await frames(); await frames();
    cards.forEach((o) => { o.h2 = height(o.c); o.H = (o.h1 + o.h2) / 2; o.cur = o.W - 15; });
    const risky = cards.filter((o) => o.h1 > o.h2 + .5);
    for (let f = 0; f < 50; f++) {
      const now = risky.map((o) => height(o.c));
      risky.forEach((o, i) => { const want = o.W - (now[i] > o.H ? 15 : 0); if (want !== o.cur) { o.cur = want; o.box.style.width = want + 'px'; o.n++; } });
      await frames();
    }
    const bad = risky.filter((o) => o.n > 4).map((o) => o.W);
    check(`Scrollleiste (${mode}): ${risky.length} gefährdete Breiten von 300 bis 1100 px pendeln sich ein` + (bad.length ? ' – pendelt bei ' + bad.slice(0, 12).join(', ') : ''), bad.length === 0);
  }
  {
    const {card, set} = fixture({width: 800});
    await frames();
    card.remove();
    document.getElementById('w').appendChild(card);
    await frames();
    check('Entfernen und Wiedereinhängen ohne Fehler', text(q(card, 'h1')) === 'DS720+' && q(card, 'ha-card').classList.contains('wide'));
    const first = q(card, '.tile');
    first.focus();
    check('Sichtbarer Fokusrahmen', !first.matches(':focus-visible') || parseFloat(getComputedStyle(first).outlineWidth) >= 2);
    const e = fixture({language: 'en'}).card;
    check('Englisch, wenn Home Assistant nicht deutsch ist', /Restart|Reboot/i.test(text(q(e, '.foot'))));
    const empty = fixture({states: {}}).card;
    check('Ohne jede Entität: Hinweis statt leerer Felder', qa(empty, '.panel:not(.hero), .tile, .act').length === 0 && /Einstellungen der Karte/.test(text(q(empty, '.hint'))));
  }
  await frames();
  check('Keine Fehlermeldungen des Browsers, auch kein „ResizeObserver loop" (' + window.__errors.slice(0, 2).join(' | ') + ')', window.__errors.length === 0);
  // --- Befunde des unabhängigen Tests ---
  {
    const f = fixture({config: {reboot_entity: 'button.same', shutdown_entity: 'button.same'}, states: {...baseStates(), 'button.same': st('unknown')}});
    const acts = () => qa(f.card, '[data-press="button.same"]');
    acts()[0].click();
    check('gleiche Entität an zwei Schaltflächen: nur die getippte fragt nach', acts().length === 2 && acts()[0].classList.contains('arm') && !acts()[1].classList.contains('arm'));
    f.card.setConfig({...f.card._config, confirm_actions: false});
    check('Bestätigung abgeschaltet: offene Nachfrage verschwindet', qa(f.card, '.act.arm').length === 0);
  }
  {
    const f = fixture({config: {confirm_actions: false}}), c = f.cfg, pending = [];
    f.card.hass = {...f.card._hass, callService: () => new Promise((r) => pending.push(r))};
    const b = () => q(f.card, `[data-press="${c.reboot_entity}"]`);
    b().click(); b().click();
    await turn();
    check('laufender Aufruf: Schaltfläche zeigt es und sendet nur einmal', b().classList.contains('busy') && pending.length === 1);
    pending.forEach((r) => r());
    await turn();
    check('Aufruf fertig: „Gesendet“', b().classList.contains('sent') && !b().classList.contains('busy'));
  }
  {
    const s = baseStates(), f = fixture({states: s}), c = f.cfg;
    s[c.update_entity] = st('off', '', {installed_version: '7.2.3-99999', latest_version: '7.2.2-72806'});
    f.set(s);
    check('nur die installierte Version ändert sich: Anzeige folgt', /7\.2\.3-99999/.test(text(q(f.card, 'ha-card'))));
  }
  {
    const f = fixture({width: 600});
    await frames();
    check('lange Titel der Aktionen ragen nicht aus der Schaltfläche', qa(f.card, '.at b').every((e) => e.scrollWidth <= e.clientWidth + 1));
    const ring = () => q(f.card, '.donut').getBoundingClientRect().width;
    const g = fixture({width: 350}); await frames(); const r1 = ring.call(null);
    const sizes = new Set();
    for (const w of [345, 350, 355, 360]) { document.getElementById('w').style.width = w + 'px'; await frames(); sizes.add(Math.round(q(g.card, '.donut').getBoundingClientRect().width)); }
    check('Ring hat feste Größen und wächst nicht stufenlos mit der Breite', sizes.size === 1);
  }
  return results;
}
"""


def launch(p):
    executable = os.environ.get("PLAYWRIGHT_CHROMIUM_EXECUTABLE")
    return p.chromium.launch(**({"executable_path": executable, "args": ["--no-sandbox"]} if executable else {}))


def main():
    source = (ROOT / "nas-card.js").read_text(encoding="utf8")
    errors = []
    with sync_playwright() as p:
        browser = launch(p)
        page = browser.new_page(viewport={"width": 1200, "height": 1000})
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.set_content(PAGE)
        page.add_script_tag(content=source)
        results = page.evaluate(TEST_JS)
        results.append({"name": "keine JavaScript-Fehler", "pass": not errors})
        if "--preview" in sys.argv:
            out = ROOT / "tests" / "out"
            out.mkdir(exist_ok=True)
            for width in (300, 350, 800):
                for mode in ("background", "inline"):
                    shot = browser.new_page(viewport={"width": width + 28, "height": 400}, device_scale_factor=2)
                    shot.set_content(PAGE)
                    shot.add_script_tag(content=source)
                    shot.evaluate("([width, mode]) => { window.fixture({width, config: {image_mode: mode}}); }", [width, mode])
                    shot.wait_for_timeout(200)
                    shot.screenshot(path=str(out / f"nas-{mode}-{width}.png"), full_page=True)
                    shot.close()
        browser.close()
    for result in results:
        print(("PASS " if result["pass"] else "FAIL ") + result["name"])
    failures = sum(not result["pass"] for result in results)
    print(f"\n{len(results)} Prüfungen, {failures} Fehler")
    if errors:
        print(errors)
    return bool(failures)


if __name__ == "__main__":
    raise SystemExit(main())
