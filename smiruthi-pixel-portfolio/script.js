const modal = document.getElementById('imageModal');
const modalImage = document.getElementById('modalImage');
const modalTitle = document.getElementById('modalTitle');
const closeButton = document.querySelector('.modal-close');

document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      if (!event.target.closest('a,button')) {
        event.preventDefault();
        card.classList.toggle('flipped');
      }
    }
  });
});

document.querySelectorAll('.view-design').forEach(button => {
  button.addEventListener('click', event => {
    const card = event.currentTarget.closest('.project-card');
    modalImage.src = card.dataset.image;
    modalTitle.textContent = card.dataset.title;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeButton.focus();
  });
});

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  modalImage.src = '';
  document.body.style.overflow = '';
}
closeButton.addEventListener('click', closeModal);
modal.addEventListener('click', event => {
  if (event.target === modal) closeModal();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && modal.classList.contains('open')) closeModal();
});
