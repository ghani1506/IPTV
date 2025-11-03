// IPTV Web Player using hls.js
// Loads channels from channels.json and allows a custom URL input.

const video = document.getElementById('video');
const statusEl = document.getElementById('status');
const channelSel = document.getElementById('channel');
const playBtn = document.getElementById('playBtn');
const stopBtn = document.getElementById('stopBtn');
const customUrl = document.getElementById('customUrl');
const loadCustom = document.getElementById('loadCustom');

let hls;

async function loadChannels() {
  try {
    const res = await fetch('channels.json');
    const channels = await res.json();
    channelSel.innerHTML = '';
    channels.forEach((c, i) => {
      const opt = document.createElement('option');
      opt.value = c.url;
      opt.textContent = `${c.name}`;
      channelSel.appendChild(opt);
    });
    status('Loaded channels.json');
  } catch (e) {
    status('Failed to load channels.json');
    console.error(e);
  }
}

function status(msg) {
  statusEl.textContent = msg;
}

function destroyHls() {
  if (hls) { hls.destroy(); hls = null; }
  video.src = '';
}

function play(url) {
  if (!url) return;
  destroyHls();
  if (Hls.isSupported()) {
    hls = new Hls({
      enableWorker: true,
      lowLatencyMode: true,
      backBufferLength: 60
    });
    hls.on(Hls.Events.ERROR, (ev, data) => {
      console.warn('HLS error', data);
      status('Playback issue (may be CORS/region blocked)');
    });
    hls.loadSource(url);
    hls.attachMedia(video);
    hls.on(Hls.Events.MANIFEST_PARSED, () => {
      video.play().catch(()=>{});
      status('Playing');
    });
  } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
    video.src = url;
    video.addEventListener('loadedmetadata', () => video.play().catch(()=>{}), { once:true });
    status('Playing (native)');
  } else {
    status('HLS not supported in this browser');
  }
}

playBtn.addEventListener('click', () => play(channelSel.value));
stopBtn.addEventListener('click', () => { destroyHls(); status('Stopped'); });
loadCustom.addEventListener('click', () => {
  const url = customUrl.value.trim();
  if (!url) return;
  if (!url.endsWith('.m3u8')) {
    alert('Please provide a direct .m3u8 HLS URL.');
    return;
  }
  play(url);
});

// Auto-load channels and start first one
loadChannels().then(() => {
  if (channelSel.options.length) play(channelSel.value);
});
