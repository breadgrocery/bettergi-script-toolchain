import fs from "fs-extra";
import { execFileSync } from "node:child_process";
import path from "node:path";

export const getInstallPath = (() => {
  let resolved = false;
  let installPath: string | undefined = undefined;
  return () => {
    if (resolved) return installPath;
    resolved = true;

    if (process.platform !== "win32") return undefined;

    const subkey = "HKCU\\Software\\Classes\\BetterGI\\shell\\open\\command";
    try {
      const output = execFileSync(
        "cmd.exe",
        ["/d", "/c", `chcp 65001>nul && reg.exe query ${subkey} /ve`],
        {
          encoding: "utf-8",
          windowsHide: true
        }
      );
      const value = output.match(/REG_SZ\s+(.+)/)?.[1]?.trim();
      if (!value) return undefined;

      const match = value.match(/[a-zA-Z]:\\(?:[^\/:*?"<>|\r\n]+\\)*[^\/:*?"<>|\r\n]*/g);
      installPath = match?.[0] && path.dirname(match[0]);
    } catch (err) {
      console.warn(`⚠️ Error reading registry path: ${subkey}: ${err}`);
      return undefined;
    }

    return installPath;
  };
})();

export const getVersion = (() => {
  let version: string | undefined = undefined;
  return async () => {
    if (version) return version;

    try {
      const installPath = getInstallPath();
      if (!installPath) return;

      const configFilePath = path.join(installPath, "User/config.json");
      const config = fs.readJSONSync(configFilePath, { encoding: "utf-8" });
      version = config["commonConfig"]?.["runForVersion"] as string;
    } catch {
      console.warn("⚠️ Error determining BetterGI version.");
    }

    return version;
  };
})();
