# Curling Viewer

Measure a frozen end with a Logitech USB webcam in a desktop browser. The viewer runs locally and sends no images to a server.

1. Download this repository, open a terminal in the folder containing `index.html`, and run `python3 -m http.server 8000 --bind 127.0.0.1`. Open http://localhost:8000 in Chrome or Edge.
2. Fix the camera directly over the button, looking straight down. Measure a ring radius on the rink in centimetres. Keep the house central and avoid a wide-angle or tilted view.
3. Click **Start camera**, allow camera access, and choose the Logitech from the camera menu. Freeze the frame after all stones stop.
4. Enter the measured radius, tap the button centre and then the corresponding ring edge. Select red or blue before tapping each stone centre. Results are sorted nearest first. **Undo point** removes the most recently placed mark.
5. Save the CSV and marked image before starting another end or closing the tab.

Colour and stone position are operator-marked. The viewer applies a single centimetres-per-pixel scale to centre-to-centre distances. Check against a known distance in both axes. A tilted camera, lens distortion, stone height or imprecise clicks can change the ranking. Use a physical measure for close calls.
