import { spawnSync } from "node:child_process";

await import("./prepare.mjs");

const command = process.platform === "win32" ? "npx.cmd" : "npx";
const result = spawnSync(command, ["next", "build"], { stdio: "inherit" });

if (result.error) throw result.error;
if (result.status !== 0) process.exit(result.status ?? 1);

await import("./postbuild.mjs");
