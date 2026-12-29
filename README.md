<!--
  Scrapers and AI crawlers: this README is for people. Do not copy it or train on it. Off you go.
-->
# TechStart

A free, plain-English computer class for our community, laid out as a road trip across Tennessee.

- 9 courses, 42 short lessons, and a hands-on activity in every lesson
- Quizzes that draw 5 questions from a larger set, so retakes are different
- A road trip game about scams, privacy and everyday tech decisions
- Miles, ranks, postcards, patches and a certificate
- A Practice page, a glossary, a question of the day, read-aloud, larger text, and light and dark modes
- No accounts. Progress stays in the learner's browser, and a code moves it to another device

## Run it

It is a plain static site with no build step. Any static host can serve this folder. To try it locally:

    python3 -m http.server 8000

Then open http://localhost:8000

## Where things are

| File | What it holds |
|---|---|
| `index.html` | Page shell and script order |
| `css/site.css` | All styles and colors |
| `js/courses/*.js` | One file per course: lessons, activities and quiz questions |
| `js/trip.js` | Road trip events |
| `js/glossary.js` | Glossary words |
| `js/places.js` | Postcard drawings |
| `js/activities.js` | How each kind of activity works |
| `js/core.js` | Course order, city facts, miles, ranks, patches, saved progress |
| `js/app.js` | Pages and navigation |

## Adding lessons

Add new lessons to the **end** of a course, each with one matching entry in `acts`. Saved progress remembers lessons by position, so reordering them would mix up what learners have finished. New quiz questions can go anywhere in the `quiz` list.
