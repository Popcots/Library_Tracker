// Fields: title, genre. author, status.
const books = [
  { title: "Fabius Bile: Primogenitor", genre: "Fiction and Gaming", author: "Josh Reynolds", status: "In Progress" },
  { title: "The Siege of Castellax", genre: "Fiction and Gaming", author: "C. L. Werner", status: "Not Started" },
  { title: "Imperator: Wrath of the Omnissiah", genre: "Fiction and Gaming", author: "Gav Thorpe", status: "finished_count" },
  { title: "Helsreach", genre: "Fiction and Gaming", author: "Aaron Dembski-Bowden", status: "Not Started" },
  { title: "Mistborn: The Final Empire", genre: "Fiction and Gaming", author: "Brandon Sanderson", status: "finished_count" },
  { title: "The Well of Ascension", genre: "Fiction and Gaming", author: "Brandon Sanderson", status: "In Progress" },
  { title: "The Hero of Ages", genre: "Fiction and Gaming", author: "Brandon Sanderson", status: "Not Started" },
  { title: "Dungeons & Dragons: Player's Handbook", genre: "Fiction and Gaming", author: "Wizards of the Coast", status: "Not Started" },
  { title: "Warhammer 40,000", genre: "Fiction and Gaming", author: "Games Workshop", status: "Not Started" },
  { title: "All of Grace", genre: "Christianity", author: "Charles H. Spurgeon", status: "Not Started" },
  { title: "The Warrior Poet Way", genre: "Christianity", author: "John Lovell", status: "In Progress" },
  { title: "The Measure of a Man", genre: "Christianity", author: "Gene A. Getz", status: "Not Started" },
  { title: "Get Your Life Back", genre: "Christianity", author: "John Eldredge", status: "Not Started" },
  { title: "On Guard", genre: "Christianity", author: "William Lane Craig", status: "Not Started" },
  { title: "Every Man a Warrior: Walking with God", genre: "Christianity", author: "Lonnie Berger", status: "finished_count" },
  { title: "Every Man a Warrior: Marriage and Raising Children", genre: "Christianity", author: "Lonnie Berger", status: "finished_count" },
  { title: "Every Man a Warrior: Money, Sex, Work, Hard Times, Making Your Life Count", genre: "Christianity", author: "Lonnie Berger", status: "finished_count" },
  { title: "The Power of Now", genre: "Personal Development", author: "Eckhart Tolle", status: "Not Started" },
  { title: "Wherever You Go, There You Are", genre: "Personal Development", author: "Jon Kabat-Zinn", status: "Not Started" },
  { title: "Mindfulness in Plain English", genre: "Personal Development", author: "Bhante Henepola Gunaratana", status: "Not Started" },
  { title: "12 Rules for Life", genre: "Personal Development", author: "Jordan B. Peterson", status: "In Progress" },
  { title: "Give to Grow", genre: "Personal Development", author: "Mo Bunnell", status: "In Progress" },
  { title: "Dr. Colbert's Fasting Zone", genre: "Personal Development", author: "Don Colbert", status: "Not Started" },
  { title: "PLCs for Beginners", genre: "Engineering", author: "M. T. White", status: "Not Started" },
  { title: "Build a Drone", genre: "Engineering", author: "Barry Davies", status: "Not Started" },
  { title: "Quality Planning and Analysis", genre: "Engineering", author: "J. M. Juran and Frank M. Gryna", status: "In Progress" },
  { title: "World Class Manufacturing", genre: "Engineering", author: "Richard J. Schonberger", status: "In Progress" },
  { title: "The Art of War", genre: "Military", author: "Sun Tzu", status: "finished_count" },
  { title: "Great Battles of World War II", genre: "Military", author: "John Macdonald", status: "Not Started" },
  { title: "Battles Map by Map", genre: "Military", author: "DK", status: "Not Started" },
  { title: "World War II Map by Map", genre: "Military", author: "DK", status: "Not Started" },
  { title: "FM 21-76", genre: "Military", author: "U.S. Army", status: "Not Started" },
  { title: "FM 5-25", genre: "Military", author: "U.S. Army", status: "Not Started" },
  { title: "TM 31-210", genre: "Military", author: "U.S. Army", status: "Not Started" },
  { title: "FM 5-31", genre: "Military", author: "U.S. Army", status: "Not Started" },
  { title: "Long Range Shooting: A Beginner's Guide to Precision Rifle Shooting", genre: "Firearms and Self-Defense", author: "Ryan M. Cleckner", status: "In Progress" },
  { title: "How to Shoot Like a Navy SEAL", genre: "Firearms and Self-Defense", author: "Chris Sajnog", status: "Not Started" },
  { title: "Violence of Mind", genre: "Firearms and Self-Defense", author: "Varg Freeborn", status: "Not Started" },
  { title: "Deadly Force: Understanding Your Right to Self Defense", genre: "Firearms and Self-Defense", author: "Massad Ayoob", status: "Not Started" },
  { title: "Shoot: Your Guide to Shooting and Competition", genre: "Firearms and Self-Defense", author: "Julie Golob", status: "In Progress" },
  { title: "Concealed Carry Class", genre: "Firearms and Self-Defense", author: "Tom Givens", status: "Not Started" },
  { title: "Green Eyes & Black Rifles", genre: "Firearms and Self-Defense", author: "Kyle E. Lamb", status: "Not Started" },
  { title: "DryFire Reloaded", genre: "Firearms and Self-Defense", author: "Ben Stoeger", status: "Not Started" },
  { title: "Lyman Reloading Handbook (50th Edition)", genre: "Firearms and Self-Defense", author: "Lyman Products", status: "Not Started" }
];

function updateHTML() {
  //In Progress List Update Code  
    for (const book of inProgress_count) {
    const item = document.createElement("li");
    item.textContent = `${book.title} by ${book.author}`;
    inProgressList.append(item);
    }
  
//Status Summary Update Code    
status_summary.textContent = `You have ${inProgress_count.length} books in progress, ${finished_count.length} books finished, ${notStarted_count.length} and books not started totaling ${books.length} books`;

//Genre Summary Update Code    
genre_summary.textContent = `You have ${fiction_count.length} Fiction books, ${christianity_count.length} Christianity books, ${pd_count.length} Personal Development books, ${engineering_count.length} Engineering books, ${military_count.length} Military books, and ${firearms_count.length} Firearms and Self-Defense books in your library`;

  //Unstarted List Update Code  
    let count = 0; 
    for (const book of genreList) { 
    const list = document.createElement("li");
    list.textContent = `${genreList[count]}`;
    GenreList.append(list);
    count = count + 1; 
    }
  
}

//Genre sortation and counting section
function fiction(book) {
  return book.genre === "Fiction and Gaming";
}
function christianity(book) {
  return book.genre === "Christianity";
}
function pd(book) {
  return book.genre === "Personal Development";
}
function engineering(book) {
  return book.genre === "Engineering";
}
function military(book) {
  return book.genre === "Military";
}
function firearms(book) {
  return book.genre === "Firearms and Self-Defense";
}

const fiction_count = books.filter(fiction);
const christianity_count = books.filter(christianity);
const pd_count = books.filter(pd);
const engineering_count = books.filter(engineering);
const military_count = books.filter(military);
const firearms_count = books.filter(firearms);

//Status sortation and counting section
function inProgress(book) {
  return book.status === "In Progress";
}
function finished(book) {
  return book.status === "finished_count";
}
function notStarted(book) {
  return book.status === "Not Started";
}

const inProgress_count = books.filter(inProgress);
const finished_count = books.filter(finished);
const notStarted_count = books.filter(notStarted);

console.log(inProgress_count.length);
console.log(finished_count.length);
console.log(notStarted_count.length);

//List one book unstarted books from every genre
const genreList = [`Fiction - ${fiction_count[1].title} by ${fiction_count[0].author}`, `Christianity - ${christianity_count[0].title} by ${christianity_count[0].author}`, `Personal Development - ${pd_count[0].title} by ${pd_count[0].author}`, `Engineering - ${engineering_count[0].title} by ${engineering_count[0].author}`, `Military - ${military_count[0].title} by ${military_count[0].author}`, `Firearms - ${firearms_count[1].title} by ${firearms_count[0].author}`];

updateHTML(); 

//The capstone rubric
//1. It runs. Someone who follows the run steps in your README gets your output, with no error.
//2. It solves the stated problem. Your README states the problem in one or two sentences, the output answers it, and any record a reader checks by hand is handled the way the problem says.
//3. Someone else can read it. Every name says what it holds or does, the indentation is even, there is no commented-out code, and the history has at least five commits whose messages say what changed.
//4. You can explain every decision in it, including any code the coach helped with. In the code review session, you answer each question without the coach, by pointing at your own code. Your AI-use note lists every coach contact: what you asked, what you kept, changed or rejected, and why.
