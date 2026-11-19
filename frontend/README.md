# MS Little Champs School – React frontend (frontend-only)

Works with no backend: all data is stored in your browser (localStorage).

## Run (Node 18+)
    npm install
    npm run dev        # open the URL Vite prints
    npm run build      # production files in /dist

## Demo logins
- Parent: 9999999999 → Send OTP → OTP is 123456
- Teacher: T001 / teacher123
- Admin: admin@school.com / admin123

## Where to edit
- src/content.js  – all text for Home / About / Gallery / Events
- src/pages.jsx   – Home, About, Gallery, News pages
- src/App.jsx     – navigation, login, Parent/Teacher/Admin portals
- src/api.js      – demo data layer. When your backend is ready, set USE_MOCK=false (the same /api routes are then called).

## Folder map (one file per page)
    src/App.jsx                 menu + routes
    src/content.js              shared text (Home, About, Gallery, Events)
    src/pages/Home.jsx          Home           src/pages/About.jsx         About Us
    src/pages/Academics.jsx     Academics      src/pages/Infrastructure.jsx Infrastructure
    src/pages/Admissions.jsx    Admissions     src/pages/Gallery.jsx       Gallery
    src/pages/News.jsx          News & Events  src/pages/Notices.jsx       Notices
    src/pages/Contact.jsx       Contact        src/pages/Login.jsx         Login
    src/portal/ParentPortal.jsx / TeacherPortal.jsx / AdminPortal.jsx   one file per portal
    src/components/common.jsx   shared pieces (enquiry form, section, data hook)

## Demo logins (frontend-only mode, data saved in the browser)
- Parent: 9999999999 → OTP 123456 (or password parent123). Other parents: 9888888888, 9777777777
- Teacher: T001 or rani@mslittlechamps.in / teacher123 (also T002, T003)
- Admin: admin@school.com / admin123
- To reset the demo data: clear the site data in your browser (or Application → Local Storage → delete "mslc-demo-db-v3").

## Portals
- src/portal/ParentPortal.jsx   Parent Portal (12 sections)
- src/portal/TeacherPortal.jsx  Teacher Panel (9 sections)
- src/portal/AdminPortal.jsx    Admin Panel (13 sections)
- src/api.js                    demo data layer – every screen calls api('/path'); set USE_MOCK=false later to use your real backend with the same paths.
