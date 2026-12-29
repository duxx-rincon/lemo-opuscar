# at.sh name t1 t2 ... : render test frames in 3 parallel processes and tile them
n=$1;shift;i=0;L=("" "" "");for t in "$@";do L[$((i%3))]+="${L[$((i%3))]:+,}$t";i=$((i+1));done
for l in "${L[@]}";do [ -n "$l" ]&&node render1.mjs at $l|grep -v ' ms'& done;wait
a="";for t in "$@";do a+=" -i out/test/t$t.jpg";done;ffmpeg -v error -y $a -filter_complex "hstack=$#,scale=2000:-1" out/$n.png
