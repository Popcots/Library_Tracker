# Capstone Plan: Librabry Tracker
Problem: I have a bunch of books; I want to make a reading list of what books I have, what genre they are, how many are in the genre, and if I have finished them or not.

Questions, with answers: Do you want to include all the books you own or limit the capstone to 10–15 books initially? (~40 entries) Do you only need the title, genre, and completion status, or do you also want to include the author? (name, author, genre, and status) Will each book belong to one genre, or can a book belong to multiple genres?(one genre) Do you want a simple Finished/Not Finished status, or do you also want an In Progress status? (Finished, Not Started, and In Progress)
 

Inputs: List of books each with name (Text), author (Text), genre (Text), and progress(Text)

Steps: 1 Keep a variable for each genre and not finished 2 Display that number for each genre 3 Make a total count for finished, in progress, and not started 4 Display that number for each 5 Display all in progress books 6 Display one book from each genre not started 

Outputs: number for each genre, total count for finished, in progress, and not started, display all in progress books, one book from each genre not started

Test Cases:
Verified number for each genre
Verified number for all statuses
Displayed all in progress books
Displayed one book of each genre

Pseudocode:
For each genre - if status !== “Finished” and genre === “Science Fiction” (for example) then count = count + 1
For each status - if status === “Finished” (for example) then count = count +1
For each in progress book - for each book in books if status = “In Progress” console.log(book and author) 
For one book of each genre not started - console.log the first array in the list of each genre 
