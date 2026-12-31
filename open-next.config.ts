import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// 站点几乎全是 SSG：用静态资产增量缓存，无需 KV/R2/D1。
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
});
