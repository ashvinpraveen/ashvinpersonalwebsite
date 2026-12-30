import { spawnSync } from "node:child_process";

// Vercel's build command. A production build with CONVEX_DEPLOY_KEY set also
// deploys the Convex functions. `convex deploy --cmd` builds the site first, so
// a failed build never reaches Convex. Every other build only builds the site.

const siteBuild = "npm run build";
const { VERCEL_ENV, CONVEX_DEPLOY_KEY, NEXT_PUBLIC_CONVEX_URL } = process.env;
const deployKey = CONVEX_DEPLOY_KEY?.trim();

if (VERCEL_ENV !== "production") {
  console.log("[convex] Not a production build. Skipping the Convex deploy.");
  run("npm", ["run", "build"]);
} else if (!deployKey) {
  console.log("[convex] CONVEX_DEPLOY_KEY is not set. Skipping the Convex deploy.");
  run("npm", ["run", "build"]);
} else {
  checkTarget();
  run("npx", [
    "convex",
    "deploy",
    "--cmd",
    siteBuild,
    "--cmd-url-env-var-name",
    "NEXT_PUBLIC_CONVEX_URL",
  ]);
}

// The key decides where the functions go. Stop if that isn't the deployment the
// site already uses, or the site would switch to a different database.
function checkTarget() {
  const target = deployKey.match(/^prod:([a-z0-9-]+)\|/)?.[1];
  if (!target) {
    fail("CONVEX_DEPLOY_KEY is not a production deploy key (it should start with \"prod:\").");
  }

  const current = NEXT_PUBLIC_CONVEX_URL?.match(/^https:\/\/([a-z0-9-]+)\./)?.[1];
  if (!current) {
    fail("Set NEXT_PUBLIC_CONVEX_URL to your production Convex URL.");
  }
  if (current !== target) {
    fail(
      `CONVEX_DEPLOY_KEY is for "${target}" but NEXT_PUBLIC_CONVEX_URL points to "${current}". Make them match.`,
    );
  }
}

function fail(message) {
  console.error(`[convex] ${message}`);
  process.exit(1);
}

function run(command, args) {
  const result = spawnSync(command, args, {
    stdio: "inherit",
    env: deployKey ? { ...process.env, CONVEX_DEPLOY_KEY: deployKey } : process.env,
  });
  if (result.error) console.error(result.error.message);
  process.exit(result.status ?? 1);
}
