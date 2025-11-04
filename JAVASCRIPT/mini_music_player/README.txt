Mini Music Player
------------------
This is a front-end music player that plays local audio files (no upload).
Features:
- Drag & drop audio files into the drop area or click "Choose Files".
- Multiple files supported; uses the browser File API (Object URLs).
- Play / Pause / Next / Previous controls.
- Progress bar with seek and duration display.
- Volume control.
- Playlist with remove buttons and persistence of filenames (you will need to re-add files each session).

How to use:
1. Download and unzip the project.
2. Open index.html in your browser (modern browsers like Chrome/Edge/Firefox).
3. Add audio files (mp3, m4a, wav, etc.) via the Choose Files button or drag & drop.
4. Click a track in the playlist or use play/next/prev.

Notes:
- For security reasons browsers do not allow saving file blobs to localStorage. The player uses object URLs which last for the session. If you refresh, re-add the files.
- If you want to include sample audio files, place them in the 'songs' folder and use the file input to select them.

Enjoy!
