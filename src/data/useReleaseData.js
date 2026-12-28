import { useState, useEffect } from 'react';
import { RUST_BASELINE, PYTHON_BASELINE } from './releaseData';

const CATALOG_URL = 'https://mcw-download.pages.dev/releases/catalog.json';
const RUST_CDN_URL = 'https://mcw-download.pages.dev/releases/rust/manifest.json';
const PYTHON_CDN_URL = 'https://mcw-download.pages.dev/releases/manifest.json';
const RUST_GH_URL = 'https://api.github.com/repos/mahiru7229/mcw-launcher-rust/releases?per_page=15';
const PYTHON_GH_URL = 'https://api.github.com/repos/mahiru7229/mcw-launcher/releases?per_page=15';

export function isNewer(tagA, tagB) {
  if (!tagA) return false;
  if (!tagB) return true;
  const cleanA = String(tagA).replace(/^v/i, '');
  const cleanB = String(tagB).replace(/^v/i, '');
  const parse = (v) => {
    const [main, ...preParts] = v.split('-');
    const parts = (main || '').split('.').map((n) => parseInt(n, 10) || 0);
    return { parts, pre: preParts.join('-') || '' };
  };
  const pa = parse(cleanA);
  const pb = parse(cleanB);
  for (let i = 0; i < Math.max(pa.parts.length, pb.parts.length); i++) {
    const na = pa.parts[i] || 0;
    const nb = pb.parts[i] || 0;
    if (na > nb) return true;
    if (na < nb) return false;
  }
  if (!pa.pre && pb.pre) return true;
  if (pa.pre && !pb.pre) return false;
  return pa.pre.localeCompare(pb.pre, undefined, { numeric: true }) > 0;
}

export function parseSizeMb(sizeLabelOrBytes) {
  if (typeof sizeLabelOrBytes === 'number' && Number.isFinite(sizeLabelOrBytes) && sizeLabelOrBytes > 0) {
    return sizeLabelOrBytes / (1024 * 1024);
  }
  const str = String(sizeLabelOrBytes || '').trim();
  const match = str.match(/([\d.]+)\s*(KB|MB|GB)/i);
  if (!match) return 0;
  const value = parseFloat(match[1]);
  if (!Number.isFinite(value) || value <= 0) return 0;
  const unit = match[2].toUpperCase();
  if (unit === 'GB') return value * 1024;
  if (unit === 'KB') return value / 1024;
  return value;
}

export function formatApproxCeilMb(sizeLabelOrBytes) {
  const mb = parseSizeMb(sizeLabelOrBytes);
  if (mb <= 0) return 0;
  const oneDec = Number(mb.toFixed(1));
  return Math.ceil(oneDec);
}

function formatSize(bytes) {
  if (!bytes || bytes <= 0) return null;
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) return `${mb.toFixed(1)} MB`;
  return `${(bytes / 1024).toFixed(1)} KB`;
}

function findAsset(assets, suffixes) {
  if (!Array.isArray(assets)) return null;
  return (
    assets.find((a) => {
      const name = String(a?.name || '').toLowerCase();
      return (
        suffixes.some((s) => name.endsWith(s)) &&
        !name.includes('legacy') &&
        !name.includes('bridge')
      );
    }) || null
  );
}

function resolveGitHubUrl(asset, ghBase, tag, filename) {
  if (Array.isArray(asset?.mirror_urls)) {
    const gh = asset.mirror_urls.find((u) => typeof u === 'string' && u.includes('github.com/'));
    if (gh) return gh;
  }
  if (typeof asset?.browser_download_url === 'string' && asset.browser_download_url.includes('github.com/')) {
    return asset.browser_download_url;
  }
  return `${ghBase}/download/${tag}/${filename}`;
}

function parseRustRelease(raw) {
  const tag = raw.tag_name;
  const assets = Array.isArray(raw.assets) ? raw.assets : [];
  const winAsset = findAsset(assets, ['-windows-x64.zip']);
  const linuxAsset = findAsset(assets, ['-linux-x64.tar.gz', '-linux-x64.zip']);
  const shaAsset = findAsset(assets, ['sha256sums.txt']);
  const ghBase = 'https://github.com/mahiru7229/mcw-launcher-rust/releases';

  const winName = winAsset?.name || 'mcw-launcher-windows-x64.zip';
  const linuxName = linuxAsset?.name || 'mcw-launcher-linux-x64.tar.gz';

  return {
    version: tag,
    name: raw.name || `MCW Launcher: Rust Edition ${tag}`,
    prerelease: Boolean(raw.prerelease),
    publishedAt: raw.published_at || '',
    htmlUrl: raw.html_url || `${ghBase}/tag/${tag}`,
    notes: String(raw.body || raw.notes || '').trim() || RUST_BASELINE.notes,
    windows: {
      filename: winName,
      sizeBytes: Number(winAsset?.size) || 0,
      size: formatSize(winAsset?.size) || RUST_BASELINE.windows.size,
      cdnUrl: `https://mcw-download.pages.dev/releases/rust/${tag}/${winName}`,
      githubUrl: resolveGitHubUrl(winAsset, ghBase, tag, winName),
    },
    linux: {
      filename: linuxName,
      sizeBytes: Number(linuxAsset?.size) || 0,
      size: formatSize(linuxAsset?.size) || RUST_BASELINE.linux.size,
      cdnUrl: `https://mcw-download.pages.dev/releases/rust/${tag}/${linuxName}`,
      githubUrl: resolveGitHubUrl(linuxAsset, ghBase, tag, linuxName),
    },
    sha256Url: shaAsset
      ? `https://mcw-download.pages.dev/releases/rust/${tag}/${shaAsset.name}`
      : `${ghBase}/tag/${tag}`,
  };
}

function parsePythonRelease(raw) {
  const tag = raw.tag_name;
  const assets = Array.isArray(raw.assets) ? raw.assets : [];
  const winAsset = findAsset(assets, ['-windows-x64.zip']);
  const linuxAsset = findAsset(assets, ['-linux-x64.zip', '-linux-x64.tar.gz']);
  const ghBase = 'https://github.com/mahiru7229/mcw-launcher/releases';

  const winName = winAsset?.name || `MCW-Launcher-${tag}-windows-x64.zip`;
  const linuxName = linuxAsset?.name || `MCW-Launcher-${tag}-linux-x64.zip`;

  return {
    version: tag,
    name: raw.name || `MCW Launcher ${tag}`,
    prerelease: Boolean(raw.prerelease),
    publishedAt: raw.published_at || '',
    htmlUrl: raw.html_url || `${ghBase}/tag/${tag}`,
    windows: {
      filename: winName,
      sizeBytes: Number(winAsset?.size) || 0,
      size: formatSize(winAsset?.size) || PYTHON_BASELINE.windows.size,
      cdnUrl: `https://mcw-download.pages.dev/releases/${tag}/${winName}`,
      githubUrl: resolveGitHubUrl(winAsset, ghBase, tag, winName),
    },
    linux: {
      filename: linuxName,
      sizeBytes: Number(linuxAsset?.size) || 0,
      size: formatSize(linuxAsset?.size) || PYTHON_BASELINE.linux.size,
      cdnUrl: `https://mcw-download.pages.dev/releases/${tag}/${linuxName}`,
      githubUrl: resolveGitHubUrl(linuxAsset, ghBase, tag, linuxName),
    },
    hotfixManifestUrl: 'https://mcw-download.pages.dev/hotfixes/manifest.json',
  };
}

async function fetchJsonWithTimeout(url, timeoutMs = 4500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export function useReleaseData() {
  const [rustChannel, setRustChannel] = useState('stable');
  const [rustStable, setRustStable] = useState(RUST_BASELINE);
  const [rustPre, setRustPre] = useState(null);
  const [pythonRelease, setPythonRelease] = useState(PYTHON_BASELINE);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function loadAll() {
      const rustMap = new Map();
      const pyMap = new Map();

      const mergeList = (map, list) => {
        if (!Array.isArray(list)) return;
        for (const item of list) {
          if (item?.tag_name && !item.draft && Array.isArray(item.assets) && item.assets.length > 0) {
            map.set(item.tag_name, item);
          }
        }
      };

      const [catalog, rustGh, pyGh] = await Promise.all([
        fetchJsonWithTimeout(CATALOG_URL, 4200),
        fetchJsonWithTimeout(RUST_GH_URL, 4800),
        fetchJsonWithTimeout(PYTHON_GH_URL, 4800),
      ]);

      if (catalog?.editions) {
        mergeList(rustMap, catalog.editions.rust?.releases);
        mergeList(pyMap, catalog.editions.python?.releases);
      }
      mergeList(rustMap, rustGh);
      mergeList(pyMap, pyGh);

      if (rustMap.size === 0) {
        const rustCdn = await fetchJsonWithTimeout(RUST_CDN_URL, 4000);
        mergeList(rustMap, rustCdn?.releases);
      }
      if (pyMap.size === 0) {
        const pyCdn = await fetchJsonWithTimeout(PYTHON_CDN_URL, 4000);
        mergeList(pyMap, pyCdn?.releases);
      }

      if (cancelled) return;

      const sortDesc = (arr) =>
        arr.sort((a, b) => (isNewer(a.tag_name, b.tag_name) ? -1 : isNewer(b.tag_name, a.tag_name) ? 1 : 0));

      const rustSorted = sortDesc(Array.from(rustMap.values()));
      if (rustSorted.length > 0) {
        const foundStable = rustSorted.find((r) => !r.prerelease) || null;
        const foundPre = rustSorted.find((r) => r.prerelease) || null;

        const parsedStable = foundStable ? parseRustRelease(foundStable) : null;
        const effectiveStable =
          parsedStable && !isNewer(RUST_BASELINE.version, parsedStable.version)
            ? parsedStable
            : RUST_BASELINE;

        const parsedPre =
          foundPre && isNewer(foundPre.tag_name, effectiveStable.version)
            ? parseRustRelease(foundPre)
            : null;

        setRustStable(effectiveStable);
        setRustPre(parsedPre);
        setRustChannel('stable');
      }

      const pySorted = sortDesc(Array.from(pyMap.values()));
      if (pySorted.length > 0) {
        const foundPy = pySorted.find((r) => !r.prerelease) || pySorted[0];
        if (foundPy && !isNewer(PYTHON_BASELINE.version, foundPy.tag_name)) {
          setPythonRelease(parsePythonRelease(foundPy));
        }
      }

      setLoading(false);
    }

    loadAll();
    return () => {
      cancelled = true;
    };
  }, []);

  const rustRelease =
    (rustChannel === 'pre' && rustPre) || rustStable || rustPre || RUST_BASELINE;

  return {
    rustRelease,
    rustStable,
    rustPre,
    rustChannel,
    setRustChannel,
    pythonRelease,
    loading,
  };
}
