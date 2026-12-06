# A Little Universe — Birthday Website

A luxury, cinematic birthday experience for Vishnu Priya. Built with plain HTML, CSS and JavaScript.

## Structure
- `index.html` — page content and sections
- `style.css` — visual design and responsive layout
- `script.js` — navigation, wish interaction, memory book and music toggle
- `assets/photos/` — add your own photographs
- `assets/audio/` — add `soft-emotional-music.mp3`

## Preview
Open `index.html` in a browser, or use VS Code with the Live Server extension.

## Add music
Put an MP3 you own or have permission to use at `assets/audio/soft-emotional-music.mp3`. Visitors must tap the music button because browsers block autoplay with sound.

## Add photos
The memory-book photo panel is currently a placeholder. To insert a photo, replace the contents of `<div class="photo" id="photo">` in `index.html` with:
`<img src="assets/photos/memory-01.jpg" alt="A favourite memory">`
Then add `.photo img {width:100%;height:100%;min-height:300px;object-fit:cover}` to `style.css`.

## Publish on GitHub Pages
1. Create a repository named `birthday-surprise`.
2. Upload all project files and folders; keep `index.html` in the root.
3. Go to **Settings → Pages**.
4. Select **Deploy from a branch**, choose `main` and `/(root)`, then Save.
5. After deployment, your site URL will be `https://YOUR-USERNAME.github.io/birthday-surprise/`.

Personalise the sample memory text and add your real photos before sharing the link.
