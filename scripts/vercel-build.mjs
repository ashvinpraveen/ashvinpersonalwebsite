import { spawnSync } from "node:child_process";

// Vercel's build command. When CONVEX_DEPLOY_KEY is set, it deploys the Convex
// functions as well as building the site: production builds go to the production
// deployment, previews get their own fresh one per branch. `convex deploy --cmd`
// builds the site first, so a failed build never reaches Convex. Without a key,
// it only builds the site.

const { VERCEL_ENV, CONVEX_DEPLOY_KEY, NEXT_PUBLIC_CONVEX_URL } = process.env;
const deployKey = CONVEX_DEPLOY_KEY?.trim();

if (!deployKey) {
  console.log("[convex] CONVEX_DEPLOY_KEY is not set. Skipping the Convex deploy.");
  run("npm", ["run", "build"]);
} else {
  if (VERCEL_ENV === "production") {
    checkProductionTarget();
  } else if (!deployKey.startsWith("preview:")) {
    fail("Preview builds need a preview deploy key (it should start with \"preview:\").");
  }
  run("npx", [
    "convex",
    "deploy",
    "--cmd",
    "npm run build",
    "--cmd-url-env-var-name",
    "NEXT_PUBLIC_CONVEX_URL",
  ]);
}

// The key decides where the functions go. Stop if that isn't the deployment the
// site already uses, or the site would switch to a different database.
function checkProductionTarget() {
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
