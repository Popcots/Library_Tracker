# Library_Tracker

This tool is designed to sort all the books I have on my bookshelf to help me understand 3 main things. The first is what books I am currently reading; the second is what the status is of all my books, either Finished, Not Started, or In Progress; and third, it tells me how many books of each genre I have, either Fiction, Personal Development, Engineering, Christianity, Military, or Firearms and Self-Defense. It also includes a quick suggestion list of one book from every genre that hasn't been started yet.

## The problem

I have a lot of books on my bookshelf, and it is very hard to keep a good list of what I'm reading, what I've finished, and what I haven't started. It is also hard to keep track of what genres I have and how many books of that genre I own.

## How to run it

You need nothing installed.

1. Open the [live page](https://popcots.github.io/Library_Tracker/).
2. The library tracker displays on the page, with the script already running and displaying the results.

Or click "Code", then "Download ZIP", unzip the folder, and open `index.html` in your browser.

## What it looks like when it works

```
Book List Report
In Progress List
Fabius Bile: Primogenitor by Josh Reynolds
The Well of Ascension by Brandon Sanderson
The Warrior Poet Way by John Lovell
12 Rules for Life by Jordan B. Peterson
Give to Grow by Mo Bunnell
Quality Planning and Analysis by J. M. Juran and Frank M. Gryna
World Class Manufacturing by Richard J. Schonberger
Long Range Shooting: A Beginner's Guide to Precision Rifle Shooting by Ryan M. Cleckner
Shoot: Your Guide to Shooting and Competition by Julie Golob
You have 9 books in progress, 1 books finished, 29 and books not started totaling 44 books

You have 9 Fiction books, 8 Christianity books, 6 Personal Development books, 4 Engineering books, 8 Military books, and 9 Firearms and Self-Defense books in your library

Unstarted Book From Every Genre List
Fiction - The Siege of Castellax by Josh Reynolds
Christianity - All of Grace by Charles H. Spurgeon
Personal Development - The Power of Now by Eckhart Tolle
Engineering - PLCs for Beginners by M. T. White
Military - Great Battles of World War II by John Macdonald
Firearms - How to Shoot Like a Navy SEAL by Ryan M. Cleckner
```

## How I built it

- Written in JavaScript, HTML, and CSS, first as a pen on CodePen, then kept here and published with GitHub Pages.
- The data is 44 entries that come directly from the books I have on my bookshelf.
- A major decision I made was to mostly focus on using prior examples rather than using the code coach. I did this so that it would force me to troubleshoot my issues mostly by myself so I can learn how to write JavaScript better.
- AI use: Used AI to generate me the 5 questions I asked in the questions section since the module recommended it, and I kept 4 of the 5 questions it gave me; I rejected the 5th since it lacked relevance.
Used AI to generate me the list of books along with the other required information from 3 pictures of my bookcase - kept the list it generated to use as the data - it can parse and process this data much faster than I can and is very good at it
Used AI to better explain and/or test me on how the code block below works so I can make sure I understand exactly how it works for my review.
    for (const book of inProgress_count) {
    const item = document.createElement("li");
    item.textContent = `${book.title} by ${book.author}`;
    list.append(item);
    }

## What I would change next

- I would add a more detailed section of code for how it recommends the unstarted book list, and I would further optimize my functions.

## Files

- `index.html`: the page, which loads `style.css` and `script.js`
- `style.css`: styles the HTML
- `script.js`: this holds the code that creates the lists and summaries, then calls for them to be displayed
- `plan.md`: my capstone plan from the course
