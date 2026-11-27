/**
 * Encodes the AIDEN product demo for the web: the 1080×1440 (3:4) master is ~85 MB, which is far too heavy for a
 * portfolio page. Output keeps the 3:4 frame and the audio track (visitors can unmute it):
 *
 *   public/work/aiden/demo-720.mp4     720×960 H.264 + AAC, faststart (playback starts before the download finishes)
 *   public/work/aiden/demo-poster.webp the AIDEN logo frame (~95 s), shown before playback begins
 *
 *   node scripts/build-video.js            # needs ffmpeg on PATH
 *   PF_AIDEN_VIDEO=path/to/master.mp4 node scripts/build-video.js
 */
const { execFileSync } = require('child_process')
const fs = require('fs')
const path = require('path')

const SRC = process.env.PF_AIDEN_VIDEO || 'C:/Users/AKASH GANAPATHY/OneDrive/Desktop/AIDEN/demo-video/AIDEN_Product_Demo.mp4'
const OUT = path.join(__dirname, '..', 'public', 'work', 'aiden')

if (!fs.existsSync(SRC)) {
  console.error('Missing source video:', SRC)
  process.exit(1)
}
fs.mkdirSync(OUT, { recursive: true })

const run = (args) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...args], { stdio: 'inherit' })

run(['-ss', '95', '-i', SRC, '-frames:v', '1', '-vf', 'scale=720:960', '-c:v', 'libwebp', '-quality', '82', path.join(OUT, 'demo-poster.webp')])
run([
  '-i', SRC,
  '-vf', 'scale=720:960:flags=lanczos',
  '-c:v', 'libx264', '-profile:v', 'high', '-preset', 'slow', '-crf', '25', '-maxrate', '1800k', '-bufsize', '3600k', '-pix_fmt', 'yuv420p',
  '-c:a', 'aac', '-b:a', '112k', '-ac', '2',
  '-movflags', '+faststart',
  path.join(OUT, 'demo-720.mp4'),
])
console.log('written:', fs.readdirSync(OUT).filter((f) => f.startsWith('demo-')).join(', '))
