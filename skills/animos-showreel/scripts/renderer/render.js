// Render one scene of reel.html frame-by-frame into an MP4.
// Usage: node render.js <scene> <out.mp4> <mediaDir> [fps] [maxSeconds]
const puppeteer = require('puppeteer-core');
const { spawn } = require('child_process');
const path = require('path');
const { pathToFileURL } = require('url');

(async () => {
  const [scene, out, mediaDir, fpsArg, maxArg] = process.argv.slice(2);
  const fps = +(fpsArg || 30);
  const b = await puppeteer.launch({
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new',
    args: ['--no-sandbox', '--allow-file-access-from-files', '--autoplay-policy=no-user-gesture-required'],
  });
  const p = await b.newPage();
  await p.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 1 });
  p.on('console', m => console.log('[page]', m.text()));
  p.on('pageerror', e => console.log('[pageerror]', e.message));
  const url = pathToFileURL(path.join(__dirname, 'reel.html')).href + '?media=' + encodeURIComponent(pathToFileURL(mediaDir).href);
  await p.goto(url);
  const dur = await p.evaluate(s => window.initScene(s), scene);
  const total = Math.round(Math.min(dur, +(maxArg || dur)) * fps);
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(fps), '-i', '-',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-pix_fmt', 'yuv420p', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const t0 = Date.now();
  for (let f = 0; f < total; f++) {
    await p.evaluate(t => window.renderAt(t), f / fps);
    const buf = await p.screenshot({ type: 'jpeg', quality: 95, clip: { x: 0, y: 0, width: 1920, height: 1080 } });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (f % 30 === 0) process.stdout.write(`\r${scene}: ${f}/${total}`);
  }
  ff.stdin.end();
  await new Promise(r => ff.on('close', r));
  console.log(`\r${scene}: ${total} frames in ${((Date.now() - t0) / 1000).toFixed(1)}s -> ${out}`);
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
