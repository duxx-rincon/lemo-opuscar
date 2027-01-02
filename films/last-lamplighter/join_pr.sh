# scene 1 without the wait after "que boricua" (188 of its 201 frames), then the other four
V="-c:v libx264 -crf 16 -preset fast -pix_fmt yuv420p"
ffmpeg -nostdin -y -v error -i out/pr/escena-1-v9.mp4 -i out/pr/escena-2-v2.mp4 -i out/pr/escena-3-v2.mp4 -i out/pr/escena-4-v2.mp4 -i out/pr/escena-5-v1.mp4 -filter_complex "[0:v]trim=end_frame=188,setpts=PTS-STARTPTS[a];[a][1:v][2:v][3:v][4:v]concat=n=5:v=1[v]" -map "[v]" -an -r 30 $V out/pr/v9.mp4 &
ffmpeg -nostdin -y -v error -i out/pr/scene1.wav -i out/pr/scene1b.wav -i out/pr/scene2.wav -i out/pr/scene4.wav -i out/pr/scene5.wav -filter_complex "[0:a]atrim=end_sample=300800,afade=t=out:st=6.2467:d=0.02[a];[a][1][2][3][4]concat=n=5:v=0:a=1" out/pr/v9.wav
wait
# scene 5: 164 frames, from page barra frames 180-343 (rendered in out/pr/f4)
ffmpeg -nostdin -y -v error -framerate 30 -start_number 180 -i out/pr/f4/%04d.jpg -frames:v 164 -vf scale=1080:1920:flags=lanczos $V out/pr/s5.mp4
ffmpeg -nostdin -y -v error -i out/pr/v9.mp4 -i out/pr/s5.mp4 -filter_complex "[0:v]trim=end_frame=839,setpts=PTS-STARTPTS[a];[a][1:v]concat=n=2:v=1[v]" -map "[v]" -an -r 30 $V out/pr/v12.mp4
