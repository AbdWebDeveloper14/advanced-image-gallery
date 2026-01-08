const images = Array.from(document.querySelectorAll('.gallery img'));
const buttons = document.querySelectorAll('.filters button');
const searchInput = document.getElementById('searchInput');

const lightbox = document.querySelector('.lightbox');
const lightImg = document.querySelector('.lightbox-img');
const closeBtn = document.querySelector('.close');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

let visibleImages = [];
let currentIndex = 0;
let activeFilter = 'all';

// FILTER BUTTONS
buttons.forEach(btn=>{
  btn.onclick=()=>{
    document.querySelector('.filters .active').classList.remove('active');
    btn.classList.add('active');
    activeFilter = btn.dataset.filter;
    applyFilters();
  };
});

// SEARCH INPUT
searchInput.addEventListener('input', applyFilters);

function applyFilters(){
  const searchText = searchInput.value.toLowerCase();

  images.forEach(img=>{
    const category = img.dataset.category.toLowerCase();
    const matchCategory = activeFilter === 'all' || category === activeFilter;
    const matchSearch = category.includes(searchText);

    img.style.display = matchCategory && matchSearch ? 'block' : 'none';
  });
}

// LIGHTBOX OPEN
document.querySelector('.gallery').onclick = e=>{
  if(e.target.tagName === 'IMG'){
    visibleImages = images.filter(img=>img.style.display !== 'none');
    currentIndex = visibleImages.indexOf(e.target);
    lightImg.src = e.target.src;
    lightbox.style.display = 'flex';
  }
};

// CLOSE
closeBtn.onclick = ()=> lightbox.style.display='none';

// NAV
prevBtn.onclick = ()=>{
  currentIndex = (currentIndex-1+visibleImages.length)%visibleImages.length;
  lightImg.src = visibleImages[currentIndex].src;
};

nextBtn.onclick = ()=>{
  currentIndex = (currentIndex+1)%visibleImages.length;
  lightImg.src = visibleImages[currentIndex].src;
};

// KEYBOARD
document.onkeydown = e=>{
  if(lightbox.style.display==='flex'){
    if(e.key==='Escape') lightbox.style.display='none';
    if(e.key==='ArrowRight') nextBtn.click();
    if(e.key==='ArrowLeft') prevBtn.click();
  }
};
