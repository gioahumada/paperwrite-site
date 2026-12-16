import { useEffect, useState } from "react";

/** The public repository the app's builds are published in. */
export const RELEASES_URL = "https://github.com/gioahumada/paperwrite-releases/releases";
const API = "https://api.github.com/repos/gioahumada/paperwrite-releases/releases/latest";

/** What the download button gets: the latest DMG, which GitHub always serves at this
 * address, even before the version is known or when GitHub's API can't be reached. */
export const LATEST_DOWNLOAD = `${RELEASES_URL}/latest/download/PaperWrite.dmg`;

export interface Release {
  version: string;
  published: Date;
  download: string;
}

interface GitHubRelease {
  tag_name: string;
  published_at: string;
  assets: Array<{ name: string; browser_download_url: string }>;
}

/** The latest release, read from GitHub once the page opens; `null` until then, or if it
 * can't be read (the button still downloads the latest). */
export function useLatestRelease(): Release | null {
  const [release, setRelease] = useState<Release | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    fetch(API, { signal: controller.signal, headers: { Accept: "application/vnd.github+json" } })
      .then((response) => (response.ok ? (response.json() as Promise<GitHubRelease>) : null))
      .then((data) => {
        if (!data) return;
        const dmg = data.assets.find((asset) => asset.name.endsWith(".dmg"));
        setRelease({
          version: data.tag_name,
          published: new Date(data.published_at),
          download: dmg?.browser_download_url ?? LATEST_DOWNLOAD,
        });
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);
  return release;
}
