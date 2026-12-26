import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type"
};

Deno.serve(async req => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405, headers: corsHeaders });
  const authorization = req.headers.get("Authorization");
  if (!authorization) return new Response("Unauthorized", { status: 401, headers: corsHeaders });

  const url = Deno.env.get("SUPABASE_URL")!;
  const publishableKey = Deno.env.get("SUPABASE_ANON_KEY")!;
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  const userClient = createClient(url, publishableKey, { global: { headers: { Authorization: authorization } } });
  const admin = createClient(url, serviceRoleKey);
  const { data: { user }, error } = await userClient.auth.getUser();
  if (error || !user) return new Response("Unauthorized", { status: 401, headers: corsHeaders });

  const { data: files } = await admin.storage.from("product-images").list(user.id, { limit: 1000 });
  if (files?.length) {
    const paths: string[] = [];
    for (const folder of files) {
      const { data: nested } = await admin.storage.from("product-images").list(`${user.id}/${folder.name}`, { limit: 1000 });
      for (const file of nested || []) paths.push(`${user.id}/${folder.name}/${file.name}`);
    }
    if (paths.length) await admin.storage.from("product-images").remove(paths);
  }

  await admin.from("events").delete().eq("user_id", user.id);
  await admin.from("user_states").delete().eq("user_id", user.id);
  const { error: deleteError } = await admin.auth.admin.deleteUser(user.id);
  if (deleteError) return new Response(deleteError.message, { status: 500, headers: corsHeaders });
  return new Response(JSON.stringify({ deleted: true }), { headers: { ...corsHeaders, "content-type": "application/json" } });
});
