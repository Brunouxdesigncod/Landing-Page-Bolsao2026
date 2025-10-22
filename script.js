// const track = document.getElementById('carousel-track');
// const prevButton = document.getElementById('prev');
// const nextButton = document.getElementById('next');
// const items = track.children;

// let currentIndex = 0;
// let isAnimating = false;

// function getVisibleItems() {
//   const width = window.innerWidth;
//   if (width <= 600) return 1;
//   if (width <= 900) return 2;
//   return 3;
// }

// function getItemWidth() {
//   return 160; // 150 + 10 margin
// }

// function cloneItemsForLoop() {
//   // Clona os itens para criar o efeito de loop
//   const totalItems = items.length;
//   for (let i = 0; i < totalItems; i++) {
//     const clone = items[i].cloneNode(true);
//     track.appendChild(clone);
//   }
// }

// function updateCarousel() {
//   if (isAnimating) return;
  
//   const visibleItems = getVisibleItems();
//   const totalOriginalItems = items.length / 2; // Porque clonamos os itens
//   const maxIndex = totalOriginalItems;
  
//   track.style.transition = 'transform 0.3s ease-in-out';
  
//   // Se chegou no final dos itens originais, vai para o inÃ­cio suavemente
//   if (currentIndex >= maxIndex) {
//     currentIndex = 0;
//     // Pequeno delay para reset suave
//     setTimeout(() => {
//       track.style.transition = 'none';
//       track.style.transform = `translateX(-${currentIndex * getItemWidth()}px)`;
//     }, 300);
//   }
  
//   // Se voltou antes do inÃ­cio, vai para o final suavemente
//   if (currentIndex < 0) {
//     currentIndex = maxIndex - 1;
//     setTimeout(() => {
//       track.style.transition = 'none';
//       track.style.transform = `translateX(-${currentIndex * getItemWidth()}px)`;
//     }, 300);
//   }
  
//   track.style.transform = `translateX(-${currentIndex * getItemWidth()}px)`;
// }

// function nextSlide() {
//   if (isAnimating) return;
//   isAnimating = true;
//   currentIndex++;
//   updateCarousel();
//   setTimeout(() => {
//     isAnimating = false;
//   }, 300);
// }

// function prevSlide() {
//   if (isAnimating) return;
//   isAnimating = true;
//   currentIndex--;
//   updateCarousel();
//   setTimeout(() => {
//     isAnimating = false;
//   }, 300);
// }

// // VersÃ£o alternativa mais simples (comente uma das duas)
// function updateCarouselSimple() {
//   const visibleItems = getVisibleItems();
//   const totalItems = track.children.length;
  
//   // Loop infinito simples
//   if (currentIndex >= totalItems - visibleItems) {
//     currentIndex = 0;
//     track.style.transition = 'none';
//     track.style.transform = `translateX(-${currentIndex * getItemWidth()}px)`;
//     // ForÃ§a um reflow
//     void track.offsetWidth;
//     track.style.transition = 'transform 0.3s ease-in-out';
//   }
  
//   if (currentIndex < 0) {
//     currentIndex = totalItems - visibleItems;
//     track.style.transition = 'none';
//     track.style.transform = `translateX(-${currentIndex * getItemWidth()}px)`;
//     void track.offsetWidth;
//     track.style.transition = 'transform 0.3s ease-in-out';
//   }
  
//   track.style.transform = `translateX(-${currentIndex * getItemWidth()}px)`;
// }

// function nextSlideSimple() {
//   currentIndex++;
//   updateCarouselSimple();
// }

// function prevSlideSimple() {
//   currentIndex--;
//   updateCarouselSimple();
// }

// // Event listeners
// prevButton.addEventListener('click', prevSlideSimple);
// nextButton.addEventListener('click', nextSlideSimple);

// window.addEventListener('resize', () => {
//   updateCarouselSimple();
// });

// // Auto-play opcional
// let autoPlayInterval;

// function startAutoPlay() {
//   autoPlayInterval = setInterval(() => {
//     nextSlideSimple();
//   }, 3000); // Muda a cada 3 segundos
// }

// function stopAutoPlay() {
//   clearInterval(autoPlayInterval);
// }

// // Iniciar auto-play
// startAutoPlay();

// // Pausar auto-play no hover
// track.addEventListener('mouseenter', stopAutoPlay);
// track.addEventListener('mouseleave', startAutoPlay);

// // Inicializar
// updateCarouselSimple();

const mainImage = document.getElementById('mainImage');
const thumbnails = document.querySelectorAll('.thumbnail');
const thumbnailsWrapper = document.getElementById('thumbnailsWrapper');
const thumbPrev = document.getElementById('thumbPrev');
const thumbNext = document.getElementById('thumbNext');

let currentIndex = 0;

// FunÃ§Ã£o para atualizar imagem principal e miniaturas
function updateMainImage(index) {
    if(index < 0) index = 0;
    if(index >= thumbnails.length) index = thumbnails.length - 1;
    currentIndex = index;
    mainImage.src = thumbnails[index].src;
}

// Clique nas miniaturas
thumbnails.forEach((thumb, index) => {
    thumb.addEventListener('click', () => updateMainImage(index));
});

// Setas
const scrollAmount = 200;

thumbPrev.addEventListener('click', () => {
    // Atualiza Ã­ndice e imagem
    updateMainImage(currentIndex - 1);
    thumbnailsWrapper.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
});

thumbNext.addEventListener('click', () => {
    // Atualiza Ã­ndice e imagem
    updateMainImage(currentIndex + 1);
    thumbnailsWrapper.scrollBy({ left: scrollAmount, behavior: 'smooth' });
});