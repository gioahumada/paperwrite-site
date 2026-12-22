import { useEffect, useState } from "react";

/** The public repository the app's builds are published in. */
export const RELEASES_URL = "https://github.com/gioahumada/paperwrite-releases/releases";
const API = "https://api.github.com/repos/gioahumada/paperwrite-releases/releases/latest";

/** The systems there's a build for, and the file each one downloads. */
export type System = "mac" | "windows";
const FILES: Record<System, string> = { mac: "PaperWrite.dmg", windows: "PaperWrite-Setup.exe" };

/** What a system's button gets: its latest file, which GitHub always serves at this
 * address, even before the version is known or when GitHub's API can't be reached. */
export function latestDownload(system: System): string {
  return `${RELEASES_URL}/latest/download/${FILES[system]}`;
}

/** The visitor's system; `null` when there's no build for it (Linux, phones) or it doesn't
 * say. An iPad calls itself a Mac, but no Mac has a touch screen. */
export function visitorSystem(): System | null {
  const agent = navigator.userAgent;
  if (/windows nt/i.test(agent)) return "windows";
  if (/macintosh/i.test(agent) && navigator.maxTouchPoints <= 1) return "mac";
  return null;
}

export interface Release {
  version: string;
  downloads: Record<System, string>;
}

interface GitHubRelease {
  tag_name: string;
  assets: Array<{ name: string; browser_download_url: string }>;
}

/** The latest release, read from GitHub once the page opens; `null` until then, or if it
 * can't be read (the buttons still download the latest). */
export function useLatestRelease(): Release | null {
  const [release, setRelease] = useState<Release | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    fetch(API, { signal: controller.signal, headers: { Accept: "application/vnd.github+json" } })
      .then((response) => (response.ok ? (response.json() as Promise<GitHubRelease>) : null))
      .then((data) => {
        if (!data) return;
        const file = (system: System) =>
          data.assets.find((asset) => asset.name === FILES[system])?.browser_download_url ??
          latestDownload(system);
        setRelease({
          version: data.tag_name,
          downloads: { mac: file("mac"), windows: file("windows") },
        });
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);
  return release;
}
