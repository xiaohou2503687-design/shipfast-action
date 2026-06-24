const { execSync } = require("child_process");
const core = require("@actions/core");

async function run() {
  try {
    const platform = core.getInput("platform") || "vercel";
    const projectDir = core.getInput("project-dir") || ".";
    const buildCmd = core.getInput("build-command");
    const envFile = core.getInput("env-file");
    const autoConfirm = core.getInput("auto-confirm") || "true";

    console.log(`🚀 ShipFast Deploy`);
    console.log(`   Platform: ${platform}`);
    console.log(`   Project: ${projectDir}`);
    if (buildCmd) console.log(`   Build: ${buildCmd}`);

    // Install ShipFast from GitHub Packages
    console.log("📦 Installing ShipFast...");
    execSync(
      `npm install -g @xiaohou2503687-design/shipfast --registry=https://npm.pkg.github.com`,
      { stdio: "inherit", env: { ...process.env, NODE_AUTH_TOKEN: process.env.GITHUB_TOKEN } }
    );

    // Run deploy
    const cmd = `shipfast deploy --platform ${platform} --dir ${projectDir}${autoConfirm === "true" ? " --yes" : ""}${buildCmd ? ` --build "${buildCmd}"` : ""}${envFile ? ` --env "${envFile}"` : ""}`;
    console.log(`⚡ Running: ${cmd}`);
    execSync(cmd, { stdio: "inherit" });

    console.log("✅ Deploy complete!");
  } catch (error) {
    core.setFailed(error.message);
  }
}

run();