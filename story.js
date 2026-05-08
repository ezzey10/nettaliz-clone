// STORY PAGE

const heroSection = document.getElementById('hero-section');
const main = document.getElementById('main');

const urlParams = new URLSearchParams(window.location.search);
const bookId = urlParams.get('id');





const displayHeroSection = (data) => {
  let bookHTML = '';
  let mainHTML = '';
  if (!bookId) {
      heroSection.innerHTML = `<h2 class="text-red-500 text-2xl">Error: No story selected!</h2>`;
    }
    const selectedBook = data.find(book => book.id == bookId);
if (!selectedBook) {
      heroSection.innerHTML = `<h2 class="text-red-500 text-2xl">Error: Story not found!</h2>`;
    } else {
    bookHTML += `
    <div class="flex flex-col md:flex-row mx-auto relative py-4 max-w-[1200px] gap-8">
            <div class="relative self-center w-[280px] h-[400px] shrink-0 duration-300 transform ease-in">
                <img src="${selectedBook.src}" alt="" class="w-full min-w-full h-full object-cover rounded-sm hover:translate-y-[-0.5em] hover:shadow-lg duration-300" />
                <div class="absolute top-4 -right-6 flex flex-col gap-2 ">
                    <span class="bg-amber-500 text-amber-50 px-3 py-1 text-sm shadow-slate-600 rounded-2xl">Ongoing</span>
                    <div class="py-1 px-3 items-center gap-1 shadow rounded-2xl flex bg-[#253443] ">
                        <i class="fa fa-star text-amber-50"></i>
                        <span class="text-amber-50 text-sm">${selectedBook.rating}</span>
                    </div>
                </div>
            </div>
            <div class="flex-1 flex flex-col gap-4">
                <h1 class="text-[2.5rem] capitalize font-bold text-amber-50">${selectedBook.title}</h1>
                <div class="flex items-center gap-4 p-3 border-t border-t-[#374151]">
                    <div class="md:w-12 w-10 aspect-square rounded-[50%] flex justify-center items-center border-2 border-amber-500 text-amber-500 bg-[#fcd34d22] text-2xl "><i class="fa fa-user "></i></div>
                    <div class="flex flex-col gap-1">
                        <span class="font-semibold text-amber-50">${selectedBook.author}</span>
                        <a href="" class="text-amber-500 cursor-pointer text-sm hover:text-[#d97706] transition-colors duration-300 ease-in">Follow Author</a>
                    </div>
                    
                </div>
                <div class="flex gap-6 text-amber-50 p-4 rounded-sm">
                    <span class="flex items-center gap-1 text-sm"><i class="fa fa-book text-amber-500"></i>${selectedBook.chapters} Chapters</span>
                    
                </div>
                <div class="flex gap-2 flex-wrap">
                ${selectedBook.tag.map(tag => `<span class="bg-[#fcd34d22] text-amber-500 px-2 py-1 rounded-sm font-medium border border-amber-200 capitalize transition-all duration-300 ease-in">${tag}</span>`).join('')}
            </div>
            <div class="flex gap-4 mt-4 flex-wrap text-[0.8em]">
                <a href="" class="px-6 py-3 text-amber-50 bg-amber-500 border-none rounded-sm cursor-pointer font-medium transition-all duration-300 ease-in ">Start Reading</a>
                <button class="flex bg-brand-background text-amber-50 border border-[#374151] rounded-sm cursor-pointer font-semibold items-center gap-2 transition-all duration-300 ease-in px-6 py-3"><i class="fa fa-bookmark"></i>Add to Libary</button>
                <div class="text-[0.8em] flex flex-col gap-[0.2em] text-amber-50">
                    <span>Share to friends</span>
                    <div class="gap-1 flex">
                        <button class="inline-flex items-center rounded-lg bg-amber-50 text-slate-900 px-7 py-2 text-[1em] font-bold "><i class="fa fa-share"></i></button>
                        <button class="inline-flex items-center rounded-lg bg-[#06a] px-7 py-2 text-sm "><i class="fab fa-facebook"></i></button>
                        <button class="inline-flex items-center rounded-lg bg-[#0a6] px-7 py-2 text-sm "><i class="fab fa-whatsapp"></i></button>

                    </div>
                </div>
            </div>
            </div>
        </div>
    `
  }
  if (selectedBook) {
    mainHTML += `
    <section id="overview" class="mb-12 bg-[#253443] rounded-sm p-8">
            <div class="">
                <h2 class="text-2xl font-bold py-4">Overview</h2>
                ${selectedBook.overview.split('.').map(paragraph => `<p class="mb-4 text-[0.9em] text-amber-50">${paragraph.trim()}.</p>`).join('')}
                 </div>
        </section>
        <section id="chapters" class="mb-12 bg-[#253443] rounded-sm p-8">
            <div class="flex flex-col justify-between mb-6 pb-4 border-b border-b-[#374151]">
                <h2 class="text-2xl font-bold py-4"><i class="fas fa-list text-amber-500"></i> Chapters (${selectedBook.chapters}) <i class="fa fa-info-circle text-amber-500 cursor-pointer" onclick="dialog.showModal()"></i></h2>
                <dialog id="dialog" class="bg-transparent backdrop:backdrop-blur-sm border-none p-0 m-0">
                    <div class="fixed top-0 text-[#888] left-0 w-full h-full flex justify-center items-center z-100">
                        <div class="bg-[#253443] flex flex-col items-start gap-4 w-[90%] max-w-[400px] rounded-xl p-6 relative transition-all duration-300 ease-in">
                        <div class="flex justify-center items-center gap-4 text-amber-500"><i class="fa fa-info-circle"></i><h3 class="text-xl font-bold">Kindly Note</h3></div>
                        <p>Around 50 chapters are planned — atmost a few more. Love it loud enough, and you might get a sequel😉</p>
                        <input onclick="dialog.close()" type="button" value="Cancel" class="p-3 text-black cursor-pointer rounded-sm px-6 border-0 outline-0 border-amber-500 bg-amber-500 hover:bg-amber-600 transition-colors duration-300 ease-in">
                    </div>
                    </div>
                </dialog>
                <div class="flex flex-col gap-4 text-sm ">
                <small class="m-2">Filter</small>
                <div class="flex gap-2">
                    <input type="text" name="chapter-filter" id="chapter-filter" placeholder="Search chapter..." class="appearance-none text-sm px-4 py-4 rounded-sm bg-[#374151] text-amber-50 outline-none focus:ring-2 focus:ring-amber-500">
                    <select name="" id="" class="appearance-none cursor-pointer p-3 border border-[#374151] text-[#f9fafb] transition-all duration-300 ease-in">
                        <option value="old">Oldest First</option>
                        <option value="new">Newest First</option>
                    </select>
                </div>
            </div>
            </div>
            
            <div class="flex flex-col gap-4 mb-8">
            ${selectedBook.chapter.map(c => {
              
              const [key, value] = Object.entries(c)[0];
              
              return `<a class="flex items-center justify-between text-[0.9em] cursor-pointer">
                    <div class="flex-4 flex flex-col">
                        <span class="text-amber-500 font-bold">Chapter ${key} </span>
                        <span class="text-amber-50">${value}</span>
                    </div>
                    <span class="flex items-center gap-2">0
                        <small>NTC</small>
                        <i class="fa fa-coins text-amber-500"></i>
                        <i class="fa fa-chevron-right flex-1"></i>
                    </span>
                </a>`
            } ).join('')}

            </div>
            <a href="" class="text-amber-500 border border-amber-500 p-4">Sign in to unlock Cheaply</a>
        </section>
        <section id="review" class="bg-[#253443] mb-12 rounded-sm p-8">
            <div>
                <div class="flex flex-col justify-between mb-6 pt-4 border-b border-b-[#1f2937]">
                    <h2 class="text-2xl font-bold">Reviews and Comments</h2>
                </div>
                <div class="grid grid-cols-[1fr] md:grid-cols-[350px_1fr] mt-8 gap-8 ">
                    <div class="flex flex-col">
                        <div class="p-8 rounded-sm mb-8 bg-[#203040] border border-slate-700 shadow-[0_1px_3px_0_black]">
                            <div class="flex items-center flex-col gap-4 p-4 bg-[#203040] rounded-sm">
                                <div class="rounded-[50%] aspect-square min-w[120px] h-[120px] text-amber-50 bg-amber-500 flex flex-col items-center justify-center transform duration-300 ease-in">
                                    <span class="text-[2.5rem] font-bold ">10</span><span class="text-[1rem] opacity-80">/10</span>
                                </div>
                                <div><span>Based on a number of reviews</span></div>
                                <button class="bg-amber-500 text-slate-800 py-1 px-4 rounded-sm font-medium cursor-pointer">Rate</button>
                            </div>
                        </div>
                        <div class="p-6 rounded-sm border border-slate-700 h-fit shadow-[0_1px_3px_0_black]">
                            <textarea name="" id="" class="w-full min-h-[100px] border-2 border-slate-700 bg-[#203040]  text-amber-50 mb-4" placeholder="Share your thoughts"></textarea>
                            <button class="text-amber-50 font-semibold bg-amber-500 px-4 py-2 text-sm rounded-sm"><i class="fa fa-paper-plane"></i> Drop Comments</button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `

  heroSection.innerHTML = bookHTML;
  main.innerHTML = mainHTML;
}
}



// FOR NAVIGATION
 const navLinks = document.querySelectorAll('.nav a');

 navLinks.forEach(link => {
   link.addEventListener('click', (e) => {
    const content = e.currentTarget.textContent.trim().toLowerCase();
  
     navLinks.forEach(nav => nav.classList.remove('text-amber-500'));
    //  console.log(e.currentTarget)
     e.currentTarget.setAttribute("href", `#${content}`)
     e.currentTarget.classList.add('text-amber-500');
   })
 })



// RANDOM IN STORY
const randomStory = document.getElementById('random-story');

const randomStoryFun = (data) => {
  let bookHTML = '';

  const randomNum = [...data].sort(()=> 0.5 - Math.random());
  const randomData = randomNum.slice(0, 3);

  randomData.forEach(book => {
    bookHTML += `<a href="story.html?id=${book.id}" class="book-item flex flex-col cursor-pointer gap-[0.5em] justify-between min-w-[10em] md:w-[12em] md:min-w-[12em] md:text-[0.9em]">
          <div class="flex flex-col gap-[0.15em]">
            <img src=${book.src} class="w-full md:w-[12em] aspect-[3.5/5] rounded-[0.4em] md:bg-cover md:center bg-no-repeat hover:scale-105 my-0.5 transition-transform duration-300 ease-in-out hover:border border-amber-500" alt=${book.title}>
            <b class="text-" 0.85em="">${book.title}</b>
            <small class="">${book.status}</small>
            <div class="flex items-center gap-[0.3em] text-[0.7em] flex-wrap">
            ${book.tag.map(tag => `
              <span class="text-amber-500 flex gap-[0.3em] items-center font-bold capitalize after:h-1 after:aspect-square after:rounded-2xl after:content-[''] after:inline-block after:bg-[#374151]">
                ${tag}
              </span>
            `).join('')}
              </div>
          </div>
        </a>`
  })
  randomStory.innerHTML = bookHTML;

  const bookItems = document.querySelectorAll('.book-item');
  bookItems.forEach(book => {
    book.addEventListener('mouseover', (e)=>{
      e.currentTarget.style.transform = 'scale(1.05)';
    })
  })
  
}


// FETCHING DATA

fetch('./data.json')
.then(response => response.json())
.then(data => {
  randomStoryFun(data);
  displayHeroSection(data);
});