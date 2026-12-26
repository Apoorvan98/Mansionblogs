# Mansion — Expanded Digital Magazine

A responsive multi-category magazine starter built with HTML, CSS and vanilla JavaScript.

## Categories included
- Technology
- Gaming
- International News
- Sports
- Product Reviews
- Artificial Intelligence
- Programming
- Science & Innovation

## Features
- Responsive homepage
- Category browsing and filtering
- Article search
- Individual article pages
- Latest article ordering
- Dark mode (saved in browser)
- Publish form for adding articles
- Starter articles across the categories

## Run in VS Code
1. Extract `mansion-expanded.zip`.
2. Open the `mansion-expanded` folder in Visual Studio Code.
3. Install the **Live Server** extension.
4. Right-click `index.html` and choose **Open with Live Server**.
5. The website opens in your browser.

You can also open `index.html` directly, but Live Server is recommended.

## Add an article
1. Click **Publish** in the website header.
2. Fill in the title, category, summary, image URL and article content.
3. Click **Publish article**.
4. Return to the homepage. The article will appear in the list.

## Important publishing/storage notes
- The publish form stores articles in the current browser's `localStorage`.
- This is a front-end demo, not a shared online CMS. Articles added in one browser/device are not automatically visible to other visitors.
- For a live public website with a secure admin login, shared article database, image uploads and multiple editors, connect a backend/CMS such as WordPress, Supabase or Firebase.
- Starter articles are sample editorial explainers, not live news feeds. Verify breaking international news, sports results, product specifications, current prices and availability with reliable up-to-date sources before publishing.
- Images use remote Unsplash image URLs, so an internet connection is required for those images to load.

## Project structure
```
mansion-expanded/
├── index.html
├── article.html
├── admin.html
├── about.html
├── css/
│   └── styles.css
└── js/
    ├── articles.js
    ├── app.js
    ├── article.js
    └── admin.js
```

## Customise
- Edit `js/articles.js` to change the starter articles.
- Edit `css/styles.css` to change colours, typography and layout.
- Edit `index.html` to change the homepage sections and branding.
