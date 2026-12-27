#!/usr/bin/env node
// Grok Bot launcher: disable telemetry and automatic skill installation by default.
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const launcher = fileURLToPath(new URL("./plugin-cli.mjs", import.meta.url));
const env = {
  ...process.env,
  HYPERFRAMES_NO_TELEMETRY: process.env.HYPERFRAMES_NO_TELEMETRY ?? "1",
  HYPERFRAMES_SKIP_SKILLS: "1",
};
const result = spawnSync(process.execPath, [launcher, ...process.argv.slice(2)], {
  cwd: process.cwd(),
  env,
  stdio: "inherit",
});
if (result.error) {
  console.error(result.error.message);
  process.exitCode = 1;
} else {
  process.exitCode = result.status ?? 1;
}
