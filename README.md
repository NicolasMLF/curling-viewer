# Curling Viewer

Measure a frozen end with a Logitech USB webcam in a desktop browser. The viewer runs locally and sends no images to a server.

1. Download this repository, open a terminal in the folder containing `index.html`, and run `python3 -m http.server 8000 --bind 127.0.0.1`. Open http://localhost:8000 in Chrome or Edge.
2. Fix the camera directly over the button, looking straight down. Measure a ring radius on the rink in centimetres. Keep the house central and avoid a wide-angle or tilted view.
3. Click **Start camera**, allow camera access, and choose the Logitech from the camera menu. Freeze the frame after all stones stop.
4. Enter the measured radius, tap the button centre and then the corresponding ring edge. Select red or blue before tapping each stone centre. Results are sorted nearest first. **Undo point** removes the most recently placed mark.
5. Save the CSV and marked image before starting another end or closing the tab.

Colour and stone position are operator-marked. The viewer applies a single centimetres-per-pixel scale to centre-to-centre distances. Check against a known distance in both axes. A tilted camera, lens distortion, stone height or imprecise clicks can change the ranking. Use a physical measure for close calls.

## Play a match

Play six ends, then extra ends while tied. The scorecard stays in this browser after a reload. A frozen image and its marks last until you replace the frame or close the tab.

Mark only stones touching the house, including any biting its outer edge. The team nearest the button scores one point for each stone closer than the other team's nearest. Distances tied at the displayed tenth of a centimetre do not count toward either team's points. Confirm close measurements physically before recording. For an empty house, calibrate the frame and record a blank end.

**Record end** adds the result to the scoreboard. Expand **Scorecard** to undo the last end or start a fresh match.

## Debug rink

Open **Open debug rink** or visit http://localhost:8000/?debug=1. Choose a scenario and click **Load frame**. Tap the centre, outer ring edge and stone centres to compare your measurements with the listed reference distances, or use **Place reference marks** to exercise scoring and exports at the exact positions. The debug scorecard has separate browser storage.
