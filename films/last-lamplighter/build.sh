rm -rf out/frames;for r in "0 52" "52 102" "102 150";do node render.mjs frames $r|grep -E 'err|page' & done;python3 audio.py;wait
ls out/frames|wc -l
ffmpeg -v error -y -framerate 30 -i out/frames/%04d.png -i out/mix.wav -vf scale=out_color_matrix=bt709:out_range=tv,format=yuv420p -c:v libx264 -crf 15 -preset medium -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 256k -shortest -movflags +faststart out/last-lamplighter-test-5s.mp4
ffmpeg -v error -y -i out/last-lamplighter-test-5s.mp4 -vf "select='not(mod(n,10))',scale=250:-1,tile=8x2" -frames:v 1 out/contact.png
