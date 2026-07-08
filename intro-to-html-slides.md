# Introduction to HTML

Use this file as a teaching-ready slide outline. Each slide includes a title, key points, and short speaker notes you can adapt to your style.

## Slide 1 - Title

**Introduction to HTML**

- What HTML is
- How it works with CSS and JavaScript
- Build a simple About Me page

**Speaker notes**

- Today we are learning the three core pieces of a webpage.
- By the end, everyone should be able to read a basic HTML file and build a small page from scratch.

---

## Slide 2 - Learning goals

- Explain the difference between HTML, CSS, and JavaScript
- Read the basic structure of an HTML document
- Recognize common tags and when to use them
- Create a simple About Me page

**Speaker notes**

- Keep the goals visible so students know where the lesson is heading.
- Remind them that the goal is understanding structure first, not making a perfect design.

---

## Slide 3 - HTML, CSS, and JavaScript: what is the difference?

**HTML** = structure and content

- Headings
- Paragraphs
- Images
- Links

**CSS** = presentation and layout

- Colors
- Fonts
- Spacing
- Positioning

**JavaScript** = behavior and interactivity

- Button clicks
- Showing or hiding content
- Updating text
- Responding to user actions

**Speaker notes**

- A useful analogy: HTML is the skeleton, CSS is the clothing/style, and JavaScript is the movement.
- If you remove CSS, the page still has content. If you remove JavaScript, the page can still exist but becomes less interactive.

---

## Slide 4 - Quick comparison example

**Same webpage, three jobs**

- HTML: "Here is a heading, a paragraph, an image, and a button."
- CSS: "Make the heading blue, center the image, and add spacing."
- JavaScript: "When the button is clicked, show a fun fact."

```html
<h1>About Me</h1>
<p>I enjoy music, games, and web development.</p>
<button>Show Fun Fact</button>
```

**Speaker notes**

- Point out that the HTML already tells us what the content is.
- CSS and JavaScript enhance the page, but HTML gives the page meaning.

---

## Slide 5 - Basic structure of an HTML file

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>About Me</title>
  </head>
  <body>
    <h1>Hello!</h1>
    <p>Welcome to my page.</p>
  </body>
</html>
```

**Speaker notes**

- `<!DOCTYPE html>` tells the browser this is an HTML5 document.
- `<html>` wraps the whole page.
- `<head>` holds information about the page.
- `<body>` holds what the user actually sees.

---

## Slide 6 - What belongs in the `<head>`?

- `<title>`: the text shown on the browser tab
- `<meta charset="UTF-8">`: character support
- `<meta name="viewport" ...>`: helps mobile layouts behave correctly
- `<link rel="stylesheet" href="styles.css">`: connects CSS
- `<script src="script.js" defer></script>`: connects JavaScript

**Speaker notes**

- Students often think everything goes in the body. Clarify that the head mostly contains page information and connections to other files.
- Mention that the title is small but important because it labels the page in the tab and bookmarks.

---

## Slide 7 - What belongs in the `<body>`?

- Headings
- Paragraphs
- Lists
- Links
- Images
- Buttons
- Sections of content

**Speaker notes**

- The body is everything the visitor reads, clicks, or sees on the page.
- When students build their About Me page, nearly all of their work will go inside the body.

---

## Slide 8 - Common text tags

| Tag | Use it for | Example |
| --- | --- | --- |
| `<h1>` to `<h6>` | Headings and subheadings | Page title, section title |
| `<p>` | Paragraph text | Short bio |
| `<strong>` | Important text | Favorite subject |
| `<em>` | Emphasized text | A word you want to stress |
| `<br>` | Line break when truly needed | Address or poem |

**Speaker notes**

- Use heading levels in order when possible.
- Avoid using headings just to make text large. Headings describe structure, not just appearance.

---

## Slide 9 - Common structure tags

| Tag | Use it for | Example |
| --- | --- | --- |
| `<header>` | Intro area for a page or section | Name and intro |
| `<main>` | Main content of the page | Main About Me content |
| `<section>` | Group of related content | Hobbies, goals, favorites |
| `<footer>` | Closing content | Contact info or copyright |
| `<div>` | Generic container when no semantic tag fits | Grouping elements for styling |
| `<span>` | Small inline container | Highlighting one word in a sentence |

**Speaker notes**

- Prefer semantic tags like `header`, `main`, and `section` when they make sense.
- Reach for `div` and `span` only when there is not a better tag for the meaning.

---

## Slide 10 - Lists, links, and images

**Lists**

- `<ul>` unordered list
- `<ol>` ordered list
- `<li>` list item

**Links**

- `<a href="https://example.com">Visit site</a>`

**Images**

- `<img src="photo.jpg" alt="A description of the image" />`

**Speaker notes**

- Great About Me pages usually need at least one list, one link, and maybe one image.
- Explain that `alt` text describes the image and improves accessibility.

---

## Slide 11 - When should I use each tag?

Ask: **What is this content?**

- A page title? Use `<h1>`
- A block of writing? Use `<p>`
- A list of favorite foods? Use `<ul>` and `<li>`
- A link to a favorite website? Use `<a>`
- A separate group like "Hobbies"? Use `<section>`

**Rule of thumb**

- Choose tags based on meaning first
- Use CSS later to change how they look

**Speaker notes**

- This is a good place to reinforce semantic HTML.
- Students often want to choose tags based on size or appearance. Bring them back to meaning.

---

## Slide 12 - Example page outline

```html
<body>
  <header>
    <h1>Your Name</h1>
    <p>A short sentence about you.</p>
  </header>

  <main>
    <section>
      <h2>About Me</h2>
      <p>Write a few sentences here.</p>
    </section>

    <section>
      <h2>My Favorites</h2>
      <ul>
        <li>Favorite food</li>
        <li>Favorite hobby</li>
        <li>Favorite movie</li>
      </ul>
    </section>
  </main>
</body>
```

**Speaker notes**

- This slide bridges the concept section and the coding demo.
- Students can see how several simple tags combine into a real page.

---

## Slide 13 - Demo: build an About Me page

**Demo goals**

- Add your name with an `<h1>`
- Add a short bio using `<p>`
- Add a list of favorites using `<ul>` and `<li>`
- Add a link to something you like
- Optionally add an image

**Speaker notes**

- Build this live while narrating each tag choice.
- Keep the demo short and focused on structure so students are not overwhelmed.

---

## Slide 14 - Suggested live coding order

1. Create the file structure
2. Type the HTML boilerplate
3. Add a `<header>` with name and intro
4. Add a `<main>` area with one or two `<section>` elements
5. Add a list, link, and image
6. If time allows, connect CSS and JavaScript files

**Speaker notes**

- Students follow better when the order is predictable.
- Tell them it is okay if their page is plain at first. Plain but well-structured is a success.

---

## Slide 15 - Student activity prompt

**Create your own About Me page**

Include:

- Your name
- A short paragraph about yourself
- A list of three favorites
- One link to a favorite website, game, artist, or video
- One optional image

**Stretch goals**

- Add another section called "Goals" or "Hobbies"
- Change the page title in the browser tab
- Add a button and connect a simple JavaScript file

---

## Slide 16 - Common beginner mistakes

- Forgetting to close tags
- Putting visible content inside `<head>` instead of `<body>`
- Using headings only for size instead of meaning
- Forgetting quotation marks in attributes
- Missing the `alt` attribute on images

**Speaker notes**

- Normalizing mistakes makes students more comfortable asking for help.
- If you are live coding, intentionally fix one common mistake to show how debugging works.

---

## Slide 17 - Recap

- HTML gives the page structure and meaning
- CSS controls the look
- JavaScript adds interactivity
- Good HTML uses clear, semantic tags
- Small pages are built by combining a few simple elements well

**Exit question**

- If I want to add a title, a list, and a link, which HTML tags would I use?

---

## Optional speaker prompt for transitions

- "Now that we know the jobs of HTML, CSS, and JavaScript, let's look at what an HTML file actually contains."
- "We have seen the building blocks, so next let's combine them into a real page."
- "Before styling anything, let's make sure the structure makes sense."
