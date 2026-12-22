{
  // The update feed of this site names the newest version and its disk image. With it, the
  // buttons download the file at once; without it, they still open the latest release.
  const home = new URL('../', document.currentScript.src);
  const load = async () => {
    const reply = await fetch(new URL('appcast.xml', home));
    if (!reply.ok) return;
    const feed = new DOMParser().parseFromString(await reply.text(), 'text/xml');
    const item = feed.querySelector('item');
    const file = item?.querySelector('enclosure');
    const url = file?.getAttribute('url') ?? '';
    if (!url.startsWith('https://github.com/aslandev2k/speedrun-english-home/releases/download/')) return;
    // On a phone or another computer the release page says more than a file that cannot open.
    if (/Macintosh/.test(navigator.userAgent)) {
      for (const link of document.querySelectorAll('[data-download]')) link.href = url;
    }
    const version = item.getElementsByTagName('sparkle:shortVersionString')[0]?.textContent;
    const size = Math.round(Number(file.getAttribute('length')) / 1e6);
    // Each language keeps its own sentence in the page.
    const line = document.querySelector('[data-version]');
    if (version && size) line.textContent = line.dataset.version.replace('{version}', version).replace('{size}', size);
  };
  load().catch(() => {});
}
