# GenomeLab | Bioinformatics & Genomic Analysis Hub

## What is GenomeLab?

GenomeLab is a website that helps you find the right computer tool for studying genomes.

A **genome** is the complete set of genetic instructions of a living thing, such as a virus, a bacterium, or a human. Scientists use special software, called **bioinformatics tools**, to read, compare, and make sense of this information. There are hundreds of these tools, and it is hard to know which one to use.

GenomeLab gathers **100 of the most useful Bioinformatics & Genomic Analysis tools** in one place and sorts them into **10 groups** (called *sectors*), with 10 tools in each. For every tool, the site explains in plain words:

- what the tool does
- what questions it can help answer
- how researchers use it in their work

**Who is it for?** Biology students, microbiologists, virologists, bioinformaticians, and PhD students, or anyone curious about genome analysis.

---

## What can you do on the website?

| Feature | What it means for you |
|---|---|
| **Home page** | A welcome screen with quick buttons and key numbers about the site |
| **About section** | A short explanation of what GenomeLab is and why it exists |
| **10 Scientific Sectors** | Ten topic cards. Click one to see only the tools that belong to that topic |
| **Search box** | Type a tool name or a topic (for example, "BLAST" or "viral genome") to find tools quickly |
| **Filters and sorting** | Narrow the list by topic or by link status, or sort it from A to Z, Z to A, or by tool number |
| **Tool details window** | Click any tool to read a fuller description in a pop-up window |
| **Statistics panel** | Shows how many tools there are and how many already have a link. It updates by itself |
| **Research Applications** | Shows how the tools help in different fields of biology |
| **Workflow section** | Explains the general path from raw genetic data to a scientific conclusion |
| **Works on phones** | The layout adjusts to small screens and includes a mobile menu |

---

## What is in the project folder?

```
genomelab/
├── index.html        # The page itself: its headings, sections, and layout
├── style.css         # The design: colors, spacing, and how things look
├── script.js         # The brain: holds the tool information and makes the page interactive
├── assets/
│   └── default-icon.svg   # The small icon shown in the browser tab
└── README.md         # This guide
```

---

## How to open the website

1. Download the project folder to your computer.
2. Open the folder and double-click `index.html`.

The site opens in your web browser (Chrome, Edge, Firefox, Safari). You do not need to install anything, and you do not need an internet connection to view it.

---

## How does it work?

You do not need to understand this to use the site, but it helps if you want to change something later.

The page has many repeated items, such as 100 tool cards. Instead of typing each one by hand into `index.html`, the information is stored once in a list inside `script.js`. When the page opens, the code reads that list and builds the cards for you.

In everyday terms: it works like a mail merge. You write the template once, store the details in a list, and the computer fills in the rest.

This means that **if you change the list, the whole page updates automatically**, including the numbers in the statistics panel.

---

## How to make changes

Open any of the files in a plain text editor (Notepad works, and so does a free editor like VS Code). Save your changes, then refresh the page in your browser to see the result.

### Add a link to a tool
Each tool has an empty space for a web address, which currently shows "Coming Soon". To add a link:

1. Open `script.js`.
2. Find the tool by searching for its name (press `Ctrl + F`).
3. Paste your web address into that tool's link space.

After that, the tool is marked **Link Ready**, and the statistics panel counts it automatically.

### Change a tool's description or icon
Open `script.js`, find the tool, and edit its text. Add useful keywords too, because the search box uses them to find the tool.

### Change a topic (sector) name or description
Edit it in `script.js`. If you rename a topic, use exactly the same name everywhere it appears, so the tools stay connected to it.

### Change colors
Open `style.css`. The main color is teal, written as `#16A6A1`. Search for that code to see where it is used, then replace it with another color code.

### Change text on the page (headline, About section, footer)
Open `index.html` and edit the text directly. The Contact area in the footer currently says "coming soon", so you can replace it with real details when you have them.

### Change the small icon in the browser tab
Replace the file `assets/default-icon.svg` with your own icon.

---

## How to put the website online

GenomeLab is a simple site made of ordinary files, so it can be published for free. Popular option is:

- **GitHub Pages:** upload the folder to GitHub and switch on Pages

Some tools (for example, ones built with Streamlit) run on their own separate pages. GenomeLab does not run them itself. It only gives you a link to open them.|

---

## License

Copyright © 2026 GenomeLab. All rights reserved.

This project, including its design, text, code, and content, is proprietary.
No part of it may be copied, reproduced, modified, distributed, or used to
create derivative works without the prior written permission of the owner.
