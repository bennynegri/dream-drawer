import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const root = path.resolve(import.meta.dirname, "..");
const read = file => fs.readFileSync(path.join(root, file), "utf8");
const assert = (condition, message) => { if (!condition) throw new Error(message); };

const manifest = JSON.parse(read("manifest.webmanifest"));
assert(manifest.name === "Dream Drawer", "Unexpected app name");
assert(manifest.display === "standalone", "PWA must use standalone display");
assert(manifest.icons?.some(icon => icon.sizes === "192x192"), "Missing 192px icon");
assert(manifest.icons?.some(icon => icon.sizes === "512x512" && icon.purpose === "any"), "Missing 512px icon");
assert(manifest.icons?.some(icon => icon.purpose === "maskable"), "Missing maskable icon");
for (const icon of manifest.icons) assert(fs.existsSync(path.join(root, icon.src)), `Missing ${icon.src}`);

const index = read("index.html");
for (const script of ["config.js", "cloud.js", "app.js"]) assert(index.includes(`src="${script}"`), `Missing ${script} from index`);
assert(index.indexOf("config.js") < index.indexOf("cloud.js"), "Config must load before cloud adapter");
assert(index.indexOf("cloud.js") < index.indexOf("app.js"), "Cloud adapter must load before app");

const config = read("config.js");
assert(!/sb_secret_|service_role\s*[:=]\s*["'][^"']+/i.test(config), "Never place a secret key in browser config");

const serviceWorker = read("sw.js");
assert(serviceWorker.includes("url.origin !== self.location.origin"), "Service worker must not cache private cross-origin requests");

for (const file of ["privacy.html", "delete-account.html", "supabase/schema.sql", "supabase/functions/delete-account/index.ts"])
  assert(fs.existsSync(path.join(root, file)), `Missing ${file}`);

console.log("Dream Drawer v7 static verification passed.");
