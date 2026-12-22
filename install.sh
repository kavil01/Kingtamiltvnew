#!/bin/bash
sudo apt update
sudo apt install -y ffmpeg xvfb google-chrome-stable nodejs npm git
npm install -g pm2
mkdir -p hls
pm2 start stream.js --name king-tv-stream
pm2 save
pm2 startup
echo "✅ DONE! M3U8 Link: http://$(curl -s ifconfig.me)/hls/live.m3u8"
