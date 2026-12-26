(function () {
  const config = window.DD_CONFIG || {};
  const configured = Boolean(config.supabaseUrl && config.supabasePublishableKey);
  const available = Boolean(configured && window.supabase?.createClient);
  const client = available
    ? window.supabase.createClient(config.supabaseUrl, config.supabasePublishableKey, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
      })
    : null;

  async function session() {
    if (!client) return null;
    const { data, error } = await client.auth.getSession();
    if (error) throw error;
    return data.session;
  }

  async function sendMagicLink(email) {
    if (!client) throw new Error("Cloud sync is not configured yet.");
    const redirectTo = `${location.origin}${location.pathname}`;
    const { error } = await client.auth.signInWithOtp({ email, options: { emailRedirectTo: redirectTo } });
    if (error) throw error;
  }

  async function signOut() {
    if (!client) return;
    const { error } = await client.auth.signOut();
    if (error) throw error;
  }

  async function loadUserState() {
    const current = await session();
    if (!current) return null;
    const { data, error } = await client
      .from("user_states")
      .select("state, updated_at")
      .eq("user_id", current.user.id)
      .maybeSingle();
    if (error) throw error;
    if (!data) return null;
    return { state: await hydrateImages(data.state), updatedAt: data.updated_at };
  }

  async function saveUserState(state) {
    const current = await session();
    if (!current) return false;
    const cloudState = stripLocalImages(state);
    const { error } = await client.from("user_states").upsert({
      user_id: current.user.id,
      state: cloudState,
      updated_at: new Date().toISOString()
    });
    if (error) throw error;
    return true;
  }

  function dataUrlToBlob(dataUrl) {
    const [header, encoded] = dataUrl.split(",");
    const mime = header.match(/data:(.*?);/)?.[1] || "image/webp";
    const binary = atob(encoded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
    return new Blob([bytes], { type: mime });
  }

  async function uploadItemImages(item) {
    const current = await session();
    if (!current) return item;
    const copy = { ...item };
    const pairs = [
      ["image", "imagePath", "framed"],
      ["originalImage", "originalImagePath", "original-frame"],
      ["sourceImage", "sourceImagePath", "source"],
      ["cleanedSource", "cleanedSourcePath", "cleaned"]
    ];
    for (const [field, pathField, label] of pairs) {
      if (!copy[field]?.startsWith?.("data:")) continue;
      const path = `${current.user.id}/${copy.id}/${label}.webp`;
      const { error } = await client.storage.from("product-images").upload(path, dataUrlToBlob(copy[field]), {
        upsert: true,
        contentType: "image/webp",
        cacheControl: "3600"
      });
      if (error) throw error;
      copy[pathField] = path;
    }
    return copy;
  }

  function stripLocalImages(state) {
    const copy = structuredClone(state);
    Object.values(copy.boards || {}).flat().forEach(item => {
      [["image", "imagePath"], ["originalImage", "originalImagePath"], ["sourceImage", "sourceImagePath"], ["cleanedSource", "cleanedSourcePath"]]
        .forEach(([field, pathField]) => {
          if (item[pathField]) item[field] = null;
        });
    });
    (copy.shelf || []).forEach(item => {
      if (item.imagePath) item.image = null;
    });
    return copy;
  }

  async function hydrateImages(state) {
    const copy = structuredClone(state);
    const items = [...Object.values(copy.boards || {}).flat(), ...(copy.shelf || [])];
    const pairs = [["image", "imagePath"], ["originalImage", "originalImagePath"], ["sourceImage", "sourceImagePath"], ["cleanedSource", "cleanedSourcePath"]];
    for (const item of items) {
      for (const [field, pathField] of pairs) {
        if (!item[pathField]) continue;
        const { data, error } = await client.storage.from("product-images").createSignedUrl(item[pathField], 60 * 60 * 24 * 7);
        if (!error) item[field] = data.signedUrl;
      }
    }
    return copy;
  }

  async function track(name, properties = {}) {
    const current = await session();
    if (!current) return;
    const { error } = await client.from("events").insert({
      user_id: current.user.id,
      event_name: name,
      properties
    });
    if (error) console.warn("Dream Drawer analytics event failed", error.message);
  }

  async function deleteAccount() {
    if (!client) throw new Error("Cloud sync is not configured yet.");
    const { error } = await client.functions.invoke("delete-account");
    if (error) throw error;
    await client.auth.signOut({ scope: "local" });
  }

  function onAuthChange(callback) {
    if (!client) return () => {};
    const { data } = client.auth.onAuthStateChange((_event, currentSession) => callback(currentSession));
    return () => data.subscription.unsubscribe();
  }

  window.DDCloud = {
    configured,
    available,
    session,
    sendMagicLink,
    signOut,
    loadUserState,
    saveUserState,
    uploadItemImages,
    track,
    deleteAccount,
    onAuthChange
  };
})();
