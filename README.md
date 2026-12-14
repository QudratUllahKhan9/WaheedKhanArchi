# Khan Studio website

React and Vite.

## Put it online
Upload **everything inside `dist/`** (including the hidden `.htaccess`) to `public_html`
on your hosting, or drag the `dist` folder into Netlify.
`dist/index.html` also opens with a double click.

## Before going live
1. Check the email, phone, WhatsApp and address in `src/data/site.js`.
2. The contact form uses formsubmit.co. Send one test message from the live site,
   then click the activation link that arrives at your studio email. Until you do,
   messages are not delivered.
3. For link previews on WhatsApp and Facebook, set `og:image` in `index.html` to the
   full address, for example `https://yourdomain.com/share.jpg`.

## Change things
    npm install
    npm run dev      # preview while editing
    npm run build    # makes a fresh dist/

* Project text: `src/data/projects.js`
* Team: `src/data/team.js`, photos in `public/team/`
* Colours and layout: `src/style.css`

## Add a project
1. Make a folder `originals/my-project/` and put the pictures in it, named 01, 02, 03.
   01 is the cover.
2. `pip install pillow` then `python tools/build_images.py`
3. Add an entry with the same name (`my-project`) in `src/data/projects.js`.
4. `npm run build`
