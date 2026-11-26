# Scheme Saathi — Version 5

**Beginner code with advanced features**, now split into three clean files:

```
scheme-saathi/
  index.html   -> the structure (what you see)
  style.css    -> the design (colours, sizes, layout)
  script.js    -> the code (search, filter, save)
```

Keep all three in the same folder and open `index.html` in a browser.
No install, no server, no internet needed.

---

## Features

| Feature | How it works |
|---|---|
| **32 schemes** | 25 central + 7 state, each with benefit, eligibility, documents and how to apply |
| **Search** | Searches the name, benefit, category, state and beneficiary group |
| **Category buttons** | Built automatically from the data (10 categories) |
| **State filter** | Pick a state and you get that state's schemes plus every All-India scheme |
| **For filter** | Farmer, student, woman, artisan, street vendor, worker, senior citizen, family |
| **Details popup** | Full information plus a link to the official website |
| **⭐ Save** | Saved in the browser, shown under the Saved tab |
| **Eligibility quiz** | Four questions, scored, top 6 schemes |
| **Sign in** | Demo for now; the Google/Firebase code is ready in a comment |
| **Mobile ready** | Everything stacks into one column on a phone |

---

## The three files

| File | What is inside |
|---|---|
| `index.html` | Only the structure — header, hero, toolbar, cards box, quiz, footer. No styles, no code. |
| `style.css` | Every rule, in numbered sections: basic settings, header, buttons, hero, toolbar, cards, quiz, footer, modal, mobile. |
| `script.js` | Every function, in `STEP 1` to `STEP 9` order, with the scheme data at the top. |

`index.html` connects them with just two lines in the head:

```html
<link rel="stylesheet" href="style.css">
```

and one line at the end of the body:

```html
<script src="script.js"></script>
```

That is all the wiring there is — this is the normal way a web project is laid out.

### Map of the script

| STEP | What it does |
|---|---|
| 1 | `schemes` — all the data (32 objects) |
| 2 | Small helpers — `getById`, save/load, `toggleSave` |
| 3 | `matchScheme()` + `searchSchemes()` — filters and search |
| 4 | `showCards()` — builds the card HTML |
| 5 | Category buttons, dropdowns, tabs, reset |
| 6 | `openDetails()` — the popup |
| 7 | `runQuiz()` — eligibility scoring |
| 8 | `signIn()` |
| 9 | `start()` — runs when the page opens |

The data lives at the top of `script.js`. If you would rather keep it separate,
cut the `var schemes = [ ... ]` block into a new file called `data.js` and load it
**before** `script.js`:

```html
<script src="data.js"></script>
<script src="script.js"></script>
```

---

## Adding a new scheme

Copy an entry at the end of the `schemes` list and change the values:

```js
{
  id: "my-scheme",
  name: "Scheme name",
  full: "Full official name",
  cat: "Agriculture",        // a new name here creates a new button automatically
  level: "Central",          // "Central" or "State"
  state: "All India",        // or a state such as "Maharashtra"
  who: ["farmer"],           // farmer, student, woman, artisan, vendor, worker, senior, family
  area: "both",              // "rural", "urban" or "both"
  maxIncome: 2.5,            // annual family income limit in lakh, 99 = no limit
  benefit: "What you get, in one line",
  desc: "Two sentences of explanation",
  eligibility: ["First condition", "Second condition"],
  docs: ["Aadhaar card", "Bank passbook"],
  apply: "Where and how to apply",
  url: "https://official-website.gov.in/"
}
```

The state dropdown and the quiz dropdown update themselves — nothing else to change.

---

## Changing colours or font size

At the top of `style.css`:
- `#111c33` — dark blue (header, hero, quiz panel)
- `#f97316` — orange (buttons, star)
- `#f4f6fa` — page background
- `body { font-size: 17px }` → change to `19px` to make everything bigger

---

## Real Google sign-in (Firebase)

The full method is written as a comment inside `signIn()` in `script.js`. Short version:

1. Create a project at <https://console.firebase.google.com>
2. **Authentication → Sign-in method → Google → Enable**
3. Copy the config from **Project settings → Your apps → Web**
4. Add two script tags before the closing body tag (from the Firebase CDN, version 10.12.2):

```html
<script src="https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js"></script>
```

5. Inside `signIn()` in `script.js`:

```js
firebase.initializeApp({ apiKey: "...", authDomain: "...", projectId: "..." });

var provider = new firebase.auth.GoogleAuthProvider();

firebase.auth().signInWithPopup(provider).then(function (result) {
  var user = result.user;
  localStorage.setItem("userName", user.displayName);
  getById("signInBtn").innerText = "Hi, " + user.displayName;
});
```

The rest of the page stays exactly the same.

> If you open `index.html` directly from disk (`file://`), everything still works.
> Only if you later add Firebase or a `fetch()` call will you need a local server,
> e.g. `python3 -m http.server` in this folder.

**Next step (optional):** to keep saved schemes in Firestore instead of the browser,
replace `localStorage` inside `getSavedList()` and `setSavedList()` with Firestore's
`getDoc` / `setDoc`. No other code needs to change, because everything reads and writes
through those two functions.

---

## Important

The information here is a plain-language summary for discovery, not an official
notification. Scheme rules and amounts change. Confirm on the scheme's official
website or on [India.gov.in](https://www.india.gov.in/) before applying.

This is not a government website. Applications are filed on the official portal.
