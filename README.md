# Radiant Life Church website (demo)

**[✏️ Edit the website in Pages CMS](https://app.pagescms.org/github/psfj96/rlc-demo/main)** · **[🌐 View the website](https://psfj96.github.io/rlc-demo/)** · **[🙏 Prayer wall](https://psfj96.github.io/rlc-demo/prayer-wall/)** · **[🔄 Is my change live yet?](https://github.com/psfj96/rlc-demo/actions)**

If the edit link asks you to sign in, choose **Sign in with GitHub**. If it doesn't open the editor, go to https://app.pagescms.org and pick **rlc-demo**.

A proof-of-concept website for Radiant Life Church, hosted free on GitHub Pages and editable without code in Pages CMS.

## Editing the website (no code needed)

1. Go to https://app.pagescms.org and sign in with GitHub.
2. Open this repository.
3. Pick a section on the left (Announcements, Service Times, Top Slideshow, and so on), make changes, and tap **Save**.
4. GitHub rebuilds the site in about a minute. To check, tap **Is my change live yet?** at the top of this page: a yellow circle means it's still building, a green check means it's live. Phones can keep showing the old page for up to 10 minutes, so add `?v=` and any word to the end of the link to see the new version right away.

Every save is kept in the repository's history, so any change can be undone.

## Adding a new section

1. In Pages CMS, open **Extra Sections** and tap **Add**.
2. Pick a style: **Text + photo**, **Cards row**, **YouTube video**, **Banner with button**, **Photo gallery** or **Scripture or quote**.
3. Fill it in, choose **Where it goes** and a **Background color**, and tap **Save**.

Turn off **Show on website** to hide a section without deleting it. Sections in the same spot appear in the order they're listed, so drag them to reorder. A few sample sections are already there, switched off, so you can see how each style works.

## Changing the top menu

Open **Top Menu** in Pages CMS. Each item has a label and a link. Add **Dropdown links** to an item to turn it into a dropdown. For now the menu points to the current radiantlifenj.com (Weebly) pages, which open in a new tab. As pages move to this site, change their links to a page here (for example `/prayer-wall/`).

## How it's built

| Path | What it is |
|---|---|
| `_data/*.yml` | The words, links and photo choices. Pages CMS edits these. |
| `images/` | Photos. Uploads from Pages CMS land here. |
| `index.html` | The homepage template. It reads from `_data/`. |
| `_includes/extra-sections.html` | Draws the Extra Sections (`_data/sections.yml`). |
| `_data/menu.yml` | The top menu and its dropdowns. |
| `prayer-wall/index.html` | The prayer wall demo page (preview mode: posts are saved only on each visitor's device). |
| `assets/site.css`, `assets/site.js` | Styles, animations and the slideshow. |
| `.pages.yml` | Tells Pages CMS which forms to show. |
| `_config.yml` | GitHub Pages (Jekyll) settings. |

The homepage has no logins, database or forms, and it stores no visitor data. The prayer wall connected to the church's Google Sheet belongs on a password-protected page, because it holds the church's private keys. This repository only has the preview version.

## Moving to the church's own web address

1. Set `baseurl: ""` and `url: https://radiantlifenj.com` in `_config.yml`.
2. Add a file named `CNAME` containing `radiantlifenj.com`.
3. Add the GitHub Pages records at the domain registrar (leave the Gmail records alone), then turn on **Enforce HTTPS** in Settings → Pages.
4. Remove the `noindex` lines in `index.html` and `prayer-wall/index.html` so search engines can list the site.
