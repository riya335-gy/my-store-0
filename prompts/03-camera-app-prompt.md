# PROMPT 3 - Camera app (the brief Webdroid's Camera was built from)

Build a premium camera app for Webdroid (HTML/CSS/JS in a WebView; photos and videos are saved into Webdroid storage under /Pictures/Camera).

Goals: natural skin tones, realistic colours, sharp detail, maximum use of what the camera hardware exposes. Do NOT fake DSLR quality with heavy filters; every enhancement is optional and off by default.

Features requested
- Photo capture saved inside Webdroid; gallery integration; DSLR-inspired viewfinder; modern premium dark UI; fast and smooth.
- Pro mode: ISO, shutter speed, EV, manual focus, white balance.
- Portrait (background blur + eye autofocus), Night, HDR, Macro, Landscape, Panorama.
- High-resolution photos; JPEG/PNG/WebP; RAW (DNG).
- Noise reduction, sharpening, detail enhancement.
- Grid lines, histogram, focus peaking, level indicator.
- Zoom, timer, burst, exposure lock.
- Live filters and cinematic presets; a photo editor with colour grading.
- Video recording with resolution and FPS controls.

Reality check you must follow in the implementation
- Web camera APIs (getUserMedia, ImageCapture, MediaStreamTrack constraints) expose ISO/shutter/EV/focus/white balance/zoom/torch ONLY when the device and WebView report them in `getCapabilities()`. Show each control only when supported, otherwise say "not supported on this camera".
- RAW/DNG, true depth-based portrait blur, and manufacturer night/HDR pipelines are not available to a web page. Provide frame-averaging night mode and exposure-bracket HDR merge as clearly labelled approximations, and list RAW as unavailable unless a native Camera2 module is added.
- Panorama = strip stitching (approximation). Eye autofocus works only where FaceDetector exists.
