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
    // The file each large button downloads, under its label. The size is counted as Chrome and GitHub show it
    // (1 MB = 1,048,576 bytes), with the decimal mark of the page's language.
    const size = Number(file.getAttribute('length')) / 1048576;
    if (!size) return;
    const digits = { minimumFractionDigits: 1, maximumFractionDigits: 1 };
    const shown = size.toLocaleString(document.documentElement.lang, digits);
    for (const line of document.querySelectorAll('[data-file]')) {
      line.textContent = `${url.split('/').pop()} · ${shown} MB`;
    }
  };
  load().catch(() => {});
}
