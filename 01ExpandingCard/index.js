const images = document.querySelectorAll('.imgTag')
console.log("🚀 ~ image:", images)

images.forEach(img => {
  img.addEventListener('click', () => {
    images.forEach(i => i.classList.remove('expanded'));
    img.classList.add('expanded');
  });
});