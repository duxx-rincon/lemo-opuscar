# The five scenes one after the other. Scene 1 ends as soon as "que boricua" has been said (166 of its 201 frames) and scene 2 starts on "Cono" (3 frames in); scene 5 is page barra, frames 180-343 (rendered in out/pr/f4). Then: python3 mix_dembow.py
V="-c:v libx264 -crf 16 -preset fast -pix_fmt yuv420p"
[ -f out/pr/s5.mp4 ] || ffmpeg -nostdin -y -v error -framerate 30 -start_number 180 -i out/pr/f4/%04d.jpg -frames:v 164 -vf scale=1080:1920:flags=lanczos $V out/pr/s5.mp4
ffmpeg -nostdin -y -v error -i out/pr/escena-1-v9.mp4 -i out/pr/escena-2-v2.mp4 -i out/pr/escena-3-v2.mp4 -i out/pr/escena-4-v2.mp4 -i out/pr/s5.mp4 -filter_complex "[0:v]trim=end_frame=166,setpts=PTS-STARTPTS[a];[1:v]trim=start_frame=3,setpts=PTS-STARTPTS[b];[a][b][2:v][3:v][4:v]concat=n=5:v=1[v]" -map "[v]" -an -r 30 $V out/pr/v13.mp4 &
ffmpeg -nostdin -y -v error -i out/pr/scene1.wav -i out/pr/scene1b.wav -i out/pr/scene2.wav -i out/pr/scene4.wav -i out/pr/scene5.wav -filter_complex "[0:a]atrim=end_sample=265600,afade=t=out:st=5.51:d=0.02[a];[1:a]atrim=start_sample=4800,asetpts=PTS-STARTPTS[b];[a][b][2][3][4]concat=n=5:v=0:a=1" out/pr/v9.wav
wait
