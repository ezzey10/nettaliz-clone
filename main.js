// HERO SLIDER IMAGES


const slider = document.querySelector('.slider');
const slides = document.querySelectorAll('.slide');
const viewCircles = document.querySelectorAll('.view-circle');
let currentSlide = 0;

const showSlide = (index) => {
  slides.forEach((slide, i) => {
    slide.classList.toggle('active', i === index);
  });
  viewCircles.forEach((circle, i) => {
    circle.classList.toggle('bg-amber-500', i === index);
    circle.classList.toggle('bg-white', i !== index);
  });
  
}

setInterval(() => {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}, 5000);

showSlide(currentSlide);


// LOGIN DROPDOWN

const loginProfile = document.getElementById('login-profile');
const dropdown = document.querySelector('.header-dropdown');

loginProfile.addEventListener('click', () => {
  dropdown.classList.toggle('hidden');
});


// CATEGORY DROPDOWN
const categoryDropdown = document.getElementById('category-dropdown');
const categoryElement = document.getElementById('category-elements');
const categoryIcon = document.getElementById('category-icon');

categoryDropdown.addEventListener('click', ()=>{
  console.log('clicked');
  categoryElement.classList.toggle('hidden');
  categoryIcon.classList.toggle('rotate-180')
})


// COUNTRY DROPDOWN

const languageDropdown = document.getElementById('language-dropdown');
const languages = document.getElementById('languages');
const langIcon = document.getElementById('lang-icon');
const langSpan = document.getElementById('lang-span');



languageDropdown.addEventListener('click', ()=>{
  // languages.forEach((lang)=>{
  //   lang.classList.toggle('hidden');

  // })
  languages.classList.toggle('hidden');
  langIcon.classList.toggle('rotate-180')
  langSpan.style.backgroundImage = 'url(./assets/icons/english.png)'

})


// MOBILE MENU

const mobileMenu = document.getElementById('mobile-menu-icon');
const mobileClose = document.getElementById('mobile-close-icon');
const mobileNav = document.getElementById('mobile-nav')

mobileMenu.addEventListener('click', ()=>{
  console.log("clicked")
  mobileNav.classList.remove('-translate-x-full')
  mobileMenu.classList.add('hidden')
  mobileClose.classList.remove('hidden')
})
mobileClose.addEventListener('click', ()=>{
  mobileNav.classList.add('-translate-x-full');
  mobileClose.classList.add('hidden');
  mobileMenu.classList.remove('hidden')
})

// FAST RISING

const fastRising = document.getElementById('fast-rising');
// console.log(fastRising)

const fastRisingFun = (data) => {
    let bookHTML = '';

  data.forEach((book, index) => {
    book.sn = index + 1;
    book.title = book.title.length > 10 ? book.title.slice(0, 15) + '...' : book.title;
    const fastRisingBook = book.overview.length > 70 ? book.overview.slice(0, 71) + '...' : book.overview;
    if (book.isFastRising){
      bookHTML += `<div class="gap-2 flex items-center md:p-4">
                <span
                  class="hidden bg-amber-500 text-black h-8 aspect-square text-xs rounded-full md:flex items-center justify-center shrink-0"
                  >${book.sn}</span
                >

                <a
                  class="cursor-pointer no-underline flex flex-col items-start md:flex-row md:items-center gap-[inherit]"
                  href="story.html?id=${book.id}"
                >
                  <img
                    class="aspect-[3.6/5] h-[8.5em] rounded-[0.2em] border-[0.5px] border-solid object-cover object-center max-[1080px]:h-[10em] bg-[url(${book.src})] bg-cover bg-center border-gray-800 hover:scale-105 my-0.5 transition-transform duration-300 ease-in-out hover:border hover:border-amber-500"
                    src=${book.src}
                    alt=""
                  />

                  <div class="text-[0.7em] justify-center flex flex-col gap-1">
                    <b class="capitalize">${book.title}</b>
                    <span class="text-amber-500">${book.author}</span>
                    <span class="text-gray-400 hidden md:block"
                      >${fastRisingBook}</span
                    >
                  </div>
                </a>
              </div>`
    }

  })

  fastRising.innerHTML = bookHTML;
}

// RANDOM SELECTION
const randomSelection = document.getElementById('random-selection');

const randomSelectionFun = (data) => {
  let bookHTML = '';

  const randomNum = [...data].sort(()=> 0.5 - Math.random());
  const randomData = randomNum.slice(0, 6);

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
  randomSelection.innerHTML = bookHTML;

  const bookItems = document.querySelectorAll('.book-item');
  bookItems.forEach(book => {
    book.addEventListener('mouseover', (e)=>{
      e.currentTarget.style.transform = 'scale(1.05)';
    })
  })
  
}



// TRENDING TAGS

const trendingSelection = document.getElementById('trending-books');
const trendingTags = document.querySelectorAll('.trending-tags a');
const trendingSection = document.getElementById('trending-section');

// console.log(trendingTags)
showTrendingBooks = (data) =>{
  const trendingBooks = (trendingData, clickedTag) => {
  let topSection = trendingSection.querySelector('div');
  
  topSection.querySelector('h4').textContent = `Search Result`;
  topSection.querySelector('small').textContent = `Books under "${clickedTag}"`; 

  let bookHTML = '';

  trendingData.forEach(book => {
    bookHTML += `<a href="story.html?id=${book.id}" class="book-item flex flex-col cursor-pointer gap-[0.5em] justify-between min-w-[10em] md:w-[12em] md:min-w-[12em] md:text-[0.9em]">
          <div class="flex flex-col gap-[0.15em]">
            <img src=${book.src} class="w-full md:w-[12em] aspect-[3.5/5] rounded-[0.4em] md:bg-cover md:center bg-no-repeat hover:scale-105 my-0.5 transition-transform duration-300 ease-in-out hover:border border-amber-500" alt=${book.title}>
            <b class="text-" 0.85em="">${book.title}</b>
            <small class="">${book.status}</small>
            <div class="flex items-center gap-[0.3em] text-[0.7em] flex-wrap">
            ${book.tag.map(tag => `
              <span class="text-amber-500 flex gap-[0.3em] items-center font-bold capitalize after:h-1 after:aspect-square after:rounded-2xl after:content-[''] after:inline-block after:bg-[#374151] afer:color-amber-50">
                ${tag}
              </span>
            `).join('')}
              
          </div>
          <span class="text-amber-50 flex gap-[0.3em] capitalize text-[0.7em]">
              <i class="fa fa-star"></i><span>${book.rating}</span>
              </span></div>
        </a>`
  })
  trendingSelection.innerHTML = bookHTML;  
}
trendingTags.forEach(tag =>{
  tag.addEventListener('click', (e)=>{
    e.preventDefault();
    trendingSection.classList.remove('hidden');
  
    let tagName = e.target.textContent.trim().toLowerCase();
    const selectedTag = tagName === "all" ? data : data.filter((book)=> {return book.tag.some(tag => tag.toLowerCase() === tagName);});
    trendingBooks(selectedTag, tagName);
  })
});
}


const genres = document.querySelectorAll('.genre button');
const popular = document.getElementById('popular');
let bookHTML = '';



// GENRE DISPLAY
  

const displayGenre = (data) =>{

  const displayBooks = (selectedGenre) => {
    let bookHTML = '';
    selectedGenre.forEach(book => {
      
        let overview = book.overview.length > 70 ? book.overview.slice(0, 71) + '...' : book.overview;
        bookHTML += `
          <a href="story.html?id=${book.id}"
            class="group relative bg-[#1f2937] rounded-[1em] p-[1em] text-[0.9em] shadow-[0_0_1px_1px_rgba(0,0,0,0.015),0_2px_1px_10px_rgba(0,0,0,0.004)] hover:border-amber-300 hover:border"
          >
            <div class="flex gap-4 leading-[1.6]">
              <img
                  src="${book.src}"
                  class="h-[10.5em] aspect-[3.5/5] bg-center bg-cover relative top-[-2.5em] group-hover:scale-105 my-0.5  rounded-sm ease-in-out group-hover:border group-hover:border-amber-500"
                  alt=""
                />
                <div class="flex flex-col text-[0.9em] cursor-pointer">
                  <b class="capitalize">${book.title}</b>
                  <span class="text-[0.8em] text-amber-500"
                    ><i class="fa fa-star"></i><span></span
                  ></span>
                  <span class="text-[0.9em] font-normal"
                    >${overview}</span
                  >
                </div>
              </div></a>
      `;
      
      });
      
      popular.innerHTML = bookHTML;  
};
displayBooks(data);

genres.forEach(genre =>{
   
    genre.addEventListener('click', (e)=>{
      e.preventDefault();
      let genr = e.target.value
      // console.log(e.target)
      const selectedGenre = genr === "all" ? data : data.filter((book)=> {return book.genre.some(gen => gen.toLowerCase() === genr);});
      displayBooks(selectedGenre);   
      if(e.target.classList.contains('border-b-4')){
        e.target.classList.remove('border-b-4')
      }else{
        genres.forEach(genr => genr.classList.remove('border-b-4'))
      }
      e.target.classList.toggle('border-b-4')


    });
    
  });
  
}








// FETCHING DATA

fetch('./data.json')
.then(response => response.json())
.then(data => {
  // console.log(data)
  fastRisingFun(data);
  randomSelectionFun(data);
  displayGenre(data)
// console.log(displayGenre(data))
showTrendingBooks(data);
})

