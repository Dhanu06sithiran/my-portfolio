Portfolio website (v4)

Node.js-ல் இயக்க:  npm start   (அல்லது  node server.js)  ->  http://localhost:3000
Node இல்லாமலும் index.html-ஐ நேரடியாக browser-ல் திறக்கலாம்.
(3D / shake animation browser-ல் ஓடும் JavaScript; Node.js server மட்டும் வழங்குகிறது.)


1. ZIP-ஐ extract பண்ணி index.html-ஐ browser-ல open பண்ணுங்க.
2. விவரங்களை மாற்ற: js/data.js
3. Photo மாற்ற: images/photo.webp (hero + contact இரண்டிற்கும் இதுவே)
4. Design மாற்ற: css/style.css
5. Resume: உங்கள் resume.docx file-ஐ index.html இருக்கும் அதே folder-ல் போடுங்க.

React பயன்படுத்திய பகுதிகள்: js/app.js (Home, Projects, Qualifications, Contact). Install எதுவும் தேவையில்லை.
Optional உண்மையான pose photos (transparent PNG, images/ folder-ல்):
left.png, right.png, smile.png = Home photo mouse பக்கம் மாறும்
developer.png, problem.png, learner.png = cards
walk.mp4 = page திறக்கும்போது ஒருமுறை ஓடும் நடை video (images/ folder)

v5 மாற்றங்கள்:
- images/developer.jpeg, problem.jpeg, learner.jpeg = About cards (எந்த overlay-யும் இல்லை, உங்கள் photo-வே தெரியும்)
- images/contact.mp4 = Contact section-ல் கை அசைக்கும் video (scroll செய்தால் தானாக ஓடும்)
