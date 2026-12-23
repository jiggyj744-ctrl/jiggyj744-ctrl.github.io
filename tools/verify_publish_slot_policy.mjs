import fs from "node:fs";
import path from "node:path";
import { publishSlots } from "./publish_slot_policy.mjs";

const root = process.cwd();
const primaryWorkflow = fs.readFileSync(path.join(root, ".github", "workflows", "continuous-indexing.yml"), "utf8");
const fallbackWorkflow = fs.readFileSync(path.join(root, ".github", "workflows", "hosted-template-fallback.yml"), "utf8");

for (const slot of publishSlots) {
  if (!primaryWorkflow.includes(`cron: "${slot.primaryCron}"`)) {
    throw new Error(`Missing primary workflow cron for slot ${slot.id}: ${slot.primaryCron}`);
  }
}

if (/\bschedule:\s*/.test(fallbackWorkflow)) {
  throw new Error("hosted-template-fallback.yml must keep schedule disabled to prevent automated template cloning");
}

if (!primaryWorkflow.includes('ALLOW_TEMPLATE_ON_PROXY_FAILURE: "0"')) {
  throw new Error('continuous-indexing.yml must keep ALLOW_TEMPLATE_ON_PROXY_FAILURE: "0"');
}

if (!fallbackWorkflow.includes('ALLOW_TEMPLATE_ON_PROXY_FAILURE: "0"')) {
  throw new Error('hosted-template-fallback.yml must keep ALLOW_TEMPLATE_ON_PROXY_FAILURE: "0"');
}

console.log(`PUBLISH_SLOT_POLICY_OK: ${publishSlots.length} primary slots (fallback schedule disabled)`);
