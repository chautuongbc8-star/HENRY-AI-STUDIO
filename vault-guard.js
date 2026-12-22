(function () {
  'use strict';
  var persist = navigator.storage && navigator.storage.persist
    ? navigator.storage.persist().catch(function () { return false; }) : Promise.resolve(false);

  function openDB(name) {
    return new Promise(function (resolve, reject) {
      var r = indexedDB.open(name);
      r.onsuccess = function () { resolve(r.result); };
      r.onerror = function () { reject(r.error); };
      r.onblocked = function () { reject(new Error('IndexedDB is blocked')); };
    });
  }
  function readStore(db, name) {
    return new Promise(function (resolve, reject) {
      var r = db.transaction(name, 'readonly').objectStore(name).getAll();
      r.onsuccess = function () { resolve(r.result); };
      r.onerror = function () { reject(r.error); };
    });
  }
  function writeStore(db, name, records) {
    return new Promise(function (resolve, reject) {
      var tx = db.transaction(name, 'readwrite');
      var store = tx.objectStore(name);
      store.clear();
      records.forEach(function (record) { store.put(record); });
      tx.oncomplete = resolve;
      tx.onerror = function () { reject(tx.error); };
      tx.onabort = function () { reject(tx.error || new Error('Restore aborted')); };
    });
  }
  function download(value) {
    var url = URL.createObjectURL(new Blob([JSON.stringify(value)], { type: 'application/json;charset=utf-8' }));
    var a = document.createElement('a');
    a.href = url;
    a.download = 'HenryVault_Backup.json';
    document.documentElement.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  var Guard = {
    isPersisted: function () { return persist; },
    mountWarning: function (containerId) {
      var box = document.getElementById(containerId);
      if (!box) return false;
      var banner = document.createElement('section');
      banner.setAttribute('role', 'alert');
      banner.style.cssText = 'display:flex;align-items:center;gap:10px;padding:12px;border:1px solid #e5b84b;border-radius:8px;background:#fff7d6;color:#3b320e;font-family:system-ui';
      var text = document.createElement('span');
      text.textContent = 'Dữ liệu học tập & sinh kế đang lưu an toàn trên máy. Không xóa dữ liệu trình duyệt mà chưa sao lưu.';
      text.style.flex = '1';
      var button = document.createElement('button');
      button.type = 'button';
      button.textContent = 'Sao lưu ngay';
      button.style.cssText = 'border:0;border-radius:6px;padding:8px 10px;background:#1f2937;color:#fff;cursor:pointer';
      button.onclick = function () { window.dispatchEvent(new CustomEvent('henry:backup-request')); };
      banner.append(text, button);
      box.prepend(banner);
      return banner;
    },
    backupToDevice: function (dbName, storeNames) {
      var db;
      return openDB(dbName).then(function (opened) {
        db = opened;
        return Promise.all(storeNames.map(function (name) {
          return readStore(db, name).then(function (records) { return [name, records]; });
        }));
      }).then(function (pairs) {
        var stores = {};
        pairs.forEach(function (pair) { stores[pair[0]] = pair[1]; });
        download({ format: 'HENRY_VAULT', version: 1, dbName: dbName, createdAt: new Date().toISOString(), stores: stores });
        db.close();
        return true;
      }).catch(function (error) { if (db) db.close(); throw error; });
    },
    restoreFromFile: function (file, dbName, onDone) {
      if (!file || !/\.json$/i.test(file.name)) {
        var invalid = new Error('Chỉ hỗ trợ tệp JSON');
        if (onDone) onDone(invalid);
        return Promise.reject(invalid);
      }
      var db, data;
      return file.text().then(function (text) {
        data = JSON.parse(text);
        if (!data || data.format !== 'HENRY_VAULT' || !data.stores || typeof data.stores !== 'object') throw new Error('Tệp sao lưu không hợp lệ');
        return openDB(dbName);
      }).then(function (opened) {
        db = opened;
        return Promise.all(Object.keys(data.stores).map(function (name) {
          if (!db.objectStoreNames.contains(name) || !Array.isArray(data.stores[name])) throw new Error('Kho dữ liệu không hợp lệ: ' + name);
          return writeStore(db, name, data.stores[name]);
        }));
      }).then(function () { db.close(); if (onDone) onDone(null); return true; })
        .catch(function (error) { if (db) db.close(); if (onDone) onDone(error); throw error; });
    },
    verifyGateAndSync: function (dbName, storeNames) {
      var db;
      var snapshot = { time: new Date().toISOString(), verified: localStorage.getItem('henry_checkin_ok') === 'true', stores: {} };
      return openDB(dbName).then(function (opened) {
        db = opened;
        return Promise.all(storeNames.filter(function (name) { return db.objectStoreNames.contains(name); }).map(function (name) {
          return readStore(db, name).then(function (records) {
            snapshot.stores[name] = records;
            records.forEach(function (record) {
              if (record && (record.verified === true || record.checkin === true || record.status === 'verified' || record.status === 'checked-in')) snapshot.verified = true;
            });
          });
        }));
      }).catch(function () {}).then(function () {
        if (db) db.close();
        localStorage.setItem('henry_latest_snapshot', JSON.stringify(snapshot));
        return snapshot;
      });
    }
  };

  function command(payload) {
    if (!payload || payload.type !== 'HENRY_CMD') return;
    window.dispatchEvent(new CustomEvent('henry:command', { detail: payload }));
    if (payload.action === 'KILL_SWITCH' && payload.layer1 === true && payload.layer2 === true) {
      if (document.getElementById('henry-kill-switch')) return;
      var overlay = document.createElement('div');
      overlay.id = 'henry-kill-switch';
      overlay.setAttribute('role', 'alertdialog');
      overlay.style.cssText = 'position:fixed;inset:0;z-index:2147483647;display:grid;place-items:center;padding:24px;background:rgba(35,0,0,.98);color:#fff;text-align:center;font-family:system-ui';
      overlay.innerHTML = '<main><h1 style="margin:0 0 12px">TỔNG CHỈ HUY - KILL SWITCH</h1><p style="margin:0;font-size:20px">Hệ thống đã được khóa an toàn. Vui lòng chờ lệnh tiếp theo.</p></main>';
      (document.documentElement || document.body).appendChild(overlay);
    } else if (payload.action === 'UPDATE') {
      setTimeout(function () { location.reload(); }, 50);
    } else if (payload.action === 'RECALL') {
      ['henry_checkin_ok', 'henry_latest_snapshot'].forEach(function (key) { localStorage.removeItem(key); });
      setTimeout(function () { location.reload(); }, 50);
    }
  }
  window.addEventListener('message', function (event) { command(event.data); });
  window.addEventListener('storage', function (event) {
    if (event.newValue) { try { command(JSON.parse(event.newValue)); } catch (error) {} }
  });
  window.VaultGuard = Guard;
})();
