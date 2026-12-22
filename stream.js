// KING TAMIL TV - Website to Live Stream
const { spawn } = require('child_process');
const TV_URL = "https://kingfmtamilgroup.blogspot.com/";
console.log('Starting KING TAMIL TV Stream... 👑');
console.log('TV Website:', TV_URL);
const chrome = spawn('xvfb-run', [
  '-s', '-screen 0 1280x720x24',
  'google-chrome', '--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage',
  '--kiosk', '--autoplay-policy=no-user-gesture-required',
  '--mute-audio', TV_URL
]);
chrome.stdout.on('data', d=>console.log('CHROME:', d.toString()));
chrome.stderr.on('data', d=>console.log('CHROME:', d.toString()));
setTimeout(()=>{
  console.log('Starting FFmpeg - Screen to M3U8...');
  const ffmpeg = spawn('ffmpeg', [
    '-f', 'x11grab', '-video_size', '1280x720', '-framerate', '25', '-i', ':0',
    '-f', 'alsa', '-i', 'default',
    '-c:v', 'libx264', '-preset', 'veryfast', '-b:v', '2500k',
    '-c:a', 'aac', '-b:a', '128k',
    '-f', 'hls', '-hls_time', '6', '-hls_list_size', '10',
    '-hls_flags', 'delete_segments',
    'hls/live.m3u8'
  ]);
  ffmpeg.stderr.on('data', d=>console.log(d.toString()));
  console.log('✅ LIVE STREAM STARTED! M3U8 Ready!');
}, 10000);
