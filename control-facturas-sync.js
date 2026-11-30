const validId = id => /^f[a-f0-9-]{36}$/.test(id);

function readInvoice(value) {
  if (typeof value !== 'string') return null;
  try {
    const invoice = JSON.parse(value);
    return invoice && ['fecha', 'numero', 'observacion'].every(field => typeof invoice[field] === 'string')
      && Array.isArray(invoice.lineas) && invoice.lineas.every(line => line
        && ['descripcion', 'cantidad', 'observacion'].every(field => typeof line[field] === 'string')) ? invoice : null;
  } catch {
    return null;
  }
}

export function createInvoiceSync({ readRecords, storeRecords, onChange }) {
  let state;

  function entries(ctx) {
    const merged = new Map(ctx.remote);
    for (const [id, local] of ctx.local) {
      const remote = merged.get(id);
      merged.set(id, { ...local, ...remote, source: local.source });
    }
    return [...merged.values()].sort((a, b) => a.createdAt - b.createdAt || a.id.localeCompare(b.id));
  }

  function notify(ctx) {
    if (ctx !== state) return;
    const shared = ctx.scope !== 'local';
    const pending = shared ? ctx.local.size : 0;
    const connected = !!ctx.room && ctx.online && ctx.ready && !ctx.readError;
    onChange(entries(ctx), {
      loaded: ctx.loaded, connected, shared, pending, uploading: ctx.uploading, error: ctx.readError || ctx.writeError || ctx.localError
    });
  }

  async function flush(ctx) {
    if (state !== ctx || !ctx.loaded || !ctx.ready || !ctx.online || ctx.uploading || ctx.writeError) return;
    const record = [...ctx.local.values()].find(entry => !ctx.deleting.has(entry.id));
    if (!record) return;
    const room = ctx.room;
    ctx.uploading = record.id;
    notify(ctx);
    try {
      if (!ctx.remote.has(record.id)) {
        const photo = await ctx.encodePhoto(record.source);
        if (ctx !== state || ctx.room !== room || !ctx.online || !ctx.ready) return;
        await room.update({
          [`facturas/${record.id}/version`]: 1,
          [`facturas/${record.id}/name`]: record.name,
          [`facturas/${record.id}/createdAt`]: record.createdAt,
          [`facturasImagenes/${record.id}`]: photo
        });
      }
      await storeRecords([], [[ctx.key, record.id]]);
      ctx.local.delete(record.id);
    } catch {
      ctx.writeError = 'No se pudo subir una foto. Sigue guardada en este navegador.';
    } finally {
      ctx.uploading = '';
      notify(ctx);
      if (ctx.online && ctx.ready && ctx.room === room) void flush(ctx);
    }
  }

  function listen(ctx, room) {
    if (ctx.ref) {
      try { ctx.ref.off('value', ctx.listener); } catch { /* La conexión anterior puede estar cerrada. */ }
    }
    ctx.room = room;
    ctx.ref = null;
    ctx.ready = false;
    ctx.readError = '';
    if (!room) return;
    const ref = ctx.ref = room.child('facturas');
    ctx.listener = snapshot => {
      if (state !== ctx || ctx.ref !== ref) return;
      ctx.ready = true;
      ctx.readError = '';
      ctx.remote = new Map(Object.entries(snapshot.val() || {}).flatMap(([id, value]) => {
        if (!validId(id) || value?.version !== 1 || typeof value.name !== 'string' || !Number.isFinite(value.createdAt)) return [];
        return [[id, { id, name: value.name, createdAt: value.createdAt, revision: value.revision || '',
          invoice: readInvoice(value.invoice), shared: true }]];
      }));
      notify(ctx);
      void flush(ctx);
    };
    ref.on('value', ctx.listener, () => {
      if (state !== ctx || ctx.ref !== ref) return;
      ctx.ready = false;
      ctx.readError = 'No se pudieron leer las facturas de la sala.';
      notify(ctx);
    });
  }

  function connect(scope, room, online, encodePhoto) {
    if (!scope) return;
    if (state?.scope !== scope) {
      if (state) listen(state, null);
      const ctx = state = {
        scope, key: `facturas:${scope}`, local: new Map(), remote: new Map(), deleting: new Set(), encodePhoto
      };
      readRecords(ctx.key).then(records => {
        ctx.local = new Map(records.map(record => [record.id, record]));
        ctx.loaded = true;
        notify(ctx);
        void flush(ctx);
      }).catch(() => {
        ctx.localError = 'No se pudo abrir el almacenamiento de facturas de este navegador.';
        notify(ctx);
      });
    }
    const ctx = state;
    const changed = ctx.online !== online || ctx.room !== room;
    ctx.online = online;
    if (ctx.room !== room) listen(ctx, room);
    if (changed) notify(ctx);
    void flush(ctx);
  }

  function retry() {
    const ctx = state;
    if (!ctx?.room) return;
    ctx.writeError = '';
    if (ctx.readError) listen(ctx, ctx.room);
    notify(ctx);
    void flush(ctx);
  }

  async function add(ctx, name, source) {
    if (ctx !== state || !ctx?.loaded) throw new Error('Cambió el espacio de trabajo. Volvé a agregar la foto.');
    const id = `f${crypto.randomUUID()}`;
    const record = { scope: ctx.key, id, name, source, createdAt: Date.now(), invoice: null, revision: '' };
    await storeRecords([record]);
    ctx.local.set(id, record);
    notify(ctx);
    void flush(ctx);
  }

  function requireConnection(ctx) {
    if (ctx !== state || !ctx?.room || !ctx.online || !ctx.ready) {
      throw new Error('Conectate a la sala para completar esta operación.');
    }
    return ctx.room;
  }

  async function photo(ctx, record) {
    if (record.source) return record.source;
    const snapshot = await requireConnection(ctx).child('facturasImagenes').child(record.id).once('value');
    const base64 = snapshot.val();
    if (typeof base64 !== 'string' || !/^[A-Za-z0-9+/]+={0,2}$/.test(base64)) {
      throw new Error('La foto no está disponible en la sala.');
    }
    const bytes = Uint8Array.from(atob(base64), char => char.charCodeAt(0));
    return new Blob([bytes], { type: 'image/jpeg' });
  }

  async function save(ctx, record, invoice) {
    const revision = crypto.randomUUID();
    if (ctx.scope === 'local') {
      const local = ctx.local.get(record.id);
      if (ctx !== state || !local) throw new Error('La foto ya no está disponible.');
      const next = { ...local, invoice, revision };
      await storeRecords([next]);
      ctx.local.set(record.id, next);
      notify(ctx);
    } else {
      const room = requireConnection(ctx);
      if (!record.shared) throw new Error('Esperá a que termine de subir la foto.');
      const value = JSON.stringify(invoice);
      const result = await room.child('facturas').child(record.id).transaction(current =>
        current?.version === 1 && (current.revision || '') === record.revision ? { ...current, invoice: value, revision } : undefined,
      undefined, false);
      if (!result.committed) throw new Error('Esta factura cambió en la sala. Cargá la versión actual antes de volver a guardar.');
    }
    return revision;
  }

  async function remove(ctx, record) {
    const { id } = record;
    if (ctx !== state || ctx.uploading === id) throw new Error('Esperá a que termine de subir la foto.');
    ctx.deleting.add(id);
    try {
      if (ctx.local.has(id)) {
        await storeRecords([], [[ctx.key, id]]);
        ctx.local.delete(id);
      }
      if (record.shared) {
        await requireConnection(ctx).update({ [`facturas/${id}`]: null, [`facturasImagenes/${id}`]: null });
      }
    } finally {
      ctx.deleting.delete(id);
      notify(ctx);
    }
  }

  return { connect, retry, add, photo, save, remove, current: () => state };
}
