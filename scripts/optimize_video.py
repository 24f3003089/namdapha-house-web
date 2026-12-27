import subprocess
import imageio_ffmpeg
import os

ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
in_file = "public/videos/namdapha-flythrough.mp4"
out_file = "public/videos/namdapha-flythrough-web.mp4"

cmd = [
    ffmpeg, "-y",
    "-i", in_file,
    "-c:v", "libx264",
    "-crf", "22",
    "-preset", "medium",
    "-g", "2",
    "-pix_fmt", "yuv420p",
    "-movflags", "+faststart",
    out_file
]

subprocess.run(cmd, check=True)
os.replace(out_file, in_file)
size_mb = os.path.getsize(in_file) / (1024 * 1024)
print(f"Optimized flythrough video: {size_mb:.2f} MB")
