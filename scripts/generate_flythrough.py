import sys
import os
import subprocess
import numpy as np
from PIL import Image, ImageFilter
import imageio_ffmpeg

def create_flythrough_video():
    ffmpeg_exe = imageio_ffmpeg.get_ffmpeg_exe()
    output_path = os.path.abspath("public/videos/namdapha-flythrough.mp4")
    
    # 4 Keyframe images
    img1_path = r"C:\Users\shive\.gemini\antigravity-ide\brain\d7e3012d-2918-4789-98ac-68ed884f125b\canopy_aerial_sunrise_1793023355212.jpg"
    img2_path = r"C:\Users\shive\.gemini\antigravity-ide\brain\d7e3012d-2918-4789-98ac-68ed884f125b\canopy_descent_1793023415849.jpg"
    img3_path = r"C:\Users\shive\.gemini\antigravity-ide\brain\d7e3012d-2918-4789-98ac-68ed884f125b\deep_rainforest_corridor_1793023450336.jpg"
    img4_path = os.path.abspath("public/images/namdapha-arena-river.png")

    target_w, target_h = 1920, 1080
    fps = 30
    duration_sec = 12
    total_frames = fps * duration_sec # 360 frames

    def load_and_prep(path):
        img = Image.open(path).convert("RGB")
        # Center crop to 16:9 aspect ratio if needed
        w, h = img.size
        target_aspect = target_w / target_h
        current_aspect = w / h
        if current_aspect > target_aspect:
            # Too wide, crop sides
            new_w = int(h * target_aspect)
            left = (w - new_w) // 2
            img = img.crop((left, 0, left + new_w, h))
        elif current_aspect < target_aspect:
            # Too tall, crop top/bottom
            new_h = int(w / target_aspect)
            top = (h - new_h) // 2
            img = img.crop((0, top, w, top + new_h))
        # Resize to slightly larger than 1920x1080 so we can zoom/pan smoothly without scaling artifacts
        return img.resize((int(target_w * 1.3), int(target_h * 1.3)), Image.Resampling.LANCZOS)

    print("Loading keyframe source images...")
    base_images = [
        load_and_prep(img1_path),
        load_and_prep(img2_path),
        load_and_prep(img3_path),
        load_and_prep(img4_path),
    ]

    # Setup FFmpeg subprocess with all-intra keyframes (-g 1) for instantaneous scrubbing
    cmd = [
        ffmpeg_exe,
        "-y",
        "-f", "rawvideo",
        "-vcodec", "rawvideo",
        "-s", f"{target_w}x{target_h}",
        "-pix_fmt", "rgb24",
        "-r", str(fps),
        "-i", "-", # Stdin pipe
        "-c:v", "libx264",
        "-pix_fmt", "yuv420p",
        "-preset", "medium",
        "-crf", "18",
        "-g", "1", # Intra-frame only for seamless 60fps bidirectional scrubbing!
        "-movflags", "+faststart",
        output_path
    ]

    print(f"Starting FFmpeg encoder to {output_path}...")
    pipe = subprocess.Popen(cmd, stdin=subprocess.PIPE, stderr=subprocess.PIPE)

    # 3 Transitions between 4 stages:
    # Stage 0 -> 1: Frame 0 to 120
    # Stage 1 -> 2: Frame 120 to 240
    # Stage 2 -> 3: Frame 240 to 360
    frames_per_stage = total_frames // 3 # 120 frames each

    # Pre-generate floating mist particle coordinates for organic atmospheric depth
    np.random.seed(42)
    num_particles = 40
    particles_x = np.random.uniform(0, target_w, num_particles)
    particles_y = np.random.uniform(0, target_h, num_particles)
    particles_speed = np.random.uniform(0.3, 1.2, num_particles)
    particles_size = np.random.uniform(2, 6, num_particles)

    for f in range(total_frames):
        stage_idx = min(f // frames_per_stage, 2)
        local_f = f % frames_per_stage
        progress = local_f / frames_per_stage # 0.0 to 1.0

        img_a = base_images[stage_idx]
        img_b = base_images[stage_idx + 1]

        # Camera continuous forward motion (zoom in & smooth descent)
        # Smooth ease for forward camera trajectory
        zoom_a = 1.0 + 0.18 * (local_f / frames_per_stage)
        zoom_b = 1.0 + 0.18 * ((local_f + frames_per_stage * 0.3) / frames_per_stage)

        # Center crops based on zoom and subtle downward camera descent
        def get_camera_view(img, zoom, progress_drift):
            base_w, base_h = img.size
            crop_w = int(target_w / zoom)
            crop_h = int(target_h / zoom)
            # Gentle downward tilt drift
            drift_y = int(progress_drift * 25)
            x0 = (base_w - crop_w) // 2
            y0 = max(0, min(base_h - crop_h, (base_h - crop_h) // 2 + drift_y))
            cropped = img.crop((x0, y0, x0 + crop_w, y0 + crop_h))
            return cropped.resize((target_w, target_h), Image.Resampling.BILINEAR)

        view_a = get_camera_view(img_a, zoom_a, progress)
        view_b = get_camera_view(img_b, zoom_b, progress)

        # Smooth S-curve cross-dissolve during the second half of each segment
        # Transition occurs between progress 0.45 and 0.95
        if progress < 0.4:
            alpha = 0.0
        elif progress > 0.9:
            alpha = 1.0
        else:
            t = (progress - 0.4) / 0.5
            # Smooth cubic hermite blend
            alpha = t * t * (3 - 2 * t)

        arr_a = np.array(view_a, dtype=np.float32)
        arr_b = np.array(view_b, dtype=np.float32)

        # Blend views
        blended = arr_a * (1.0 - alpha) + arr_b * alpha

        # Subtle floating atmospheric light particles
        for i in range(num_particles):
            px = int((particles_x[i] + f * particles_speed[i] * 0.7) % target_w)
            py = int((particles_y[i] - f * particles_speed[i] * 0.4) % target_h)
            rad = int(particles_size[i])
            x_min = max(0, px - rad)
            x_max = min(target_w, px + rad)
            y_min = max(0, py - rad)
            y_max = min(target_h, py + rad)
            # Add warm soft glow
            blended[y_min:y_max, x_min:x_max, 0] = np.clip(blended[y_min:y_max, x_min:x_max, 0] + 18, 0, 255)
            blended[y_min:y_max, x_min:x_max, 1] = np.clip(blended[y_min:y_max, x_min:x_max, 1] + 16, 0, 255)
            blended[y_min:y_max, x_min:x_max, 2] = np.clip(blended[y_min:y_max, x_min:x_max, 2] + 10, 0, 255)

        out_frame = np.clip(blended, 0, 255).astype(np.uint8)
        pipe.stdin.write(out_frame.tobytes())

        if (f + 1) % 60 == 0 or f == total_frames - 1:
            print(f"Rendered {f + 1}/{total_frames} frames ({int((f+1)/total_frames*100)}%)...")

    pipe.stdin.close()
    stderr_out = pipe.stderr.read().decode("utf-8", errors="ignore")
    pipe.wait()

    if pipe.returncode == 0:
        file_size_mb = os.path.getsize(output_path) / (1024 * 1024)
        print(f"SUCCESS: Video generated at {output_path} ({file_size_mb:.2f} MB)")
    else:
        print(f"FFmpeg error: {stderr_out}")

if __name__ == "__main__":
    create_flythrough_video()
