const cart = new Map();

function updateCartCount(){
  const countEl = document.getElementById('cartCount');
  if(countEl) countEl.textContent = Array.from(cart.values()).reduce((a,b)=>a+b,0);
}

window.addEventListener('DOMContentLoaded', ()=>{
  
  const y = new Date().getFullYear();
  const yEl = document.getElementById('year');
  const yEl2 = document.getElementById('year2');
  if(yEl) yEl.textContent = y;
  if(yEl2) yEl2.textContent = y;

  updateCartCount();

  document.querySelectorAll('.product-card').forEach(card=>{
    const id = card.dataset.id;
    const price = parseFloat(card.dataset.price || '0');
    const addBtn = card.querySelector('.add-to-cart');
    const removeBtn = card.querySelector('.remove-from-cart');

    if(addBtn){
      addBtn.addEventListener('click', ()=>{
        const qty = cart.get(id) || 0;
        cart.set(id, qty+1);
        updateCartCount();
        
        addBtn.textContent = 'Added ✓';
        setTimeout(()=> addBtn.textContent = 'Add to Cart', 900);
      });
    }

    if(removeBtn){
      removeBtn.addEventListener('click', ()=>{
        if(cart.has(id)){
          const qty = cart.get(id);
          if(qty>1) cart.set(id, qty-1);
          else cart.delete(id);
          updateCartCount();
          removeBtn.textContent = 'Removed';
          setTimeout(()=> removeBtn.textContent = 'Remove', 700);
        }
      });
    }
  });

  document.querySelectorAll('.nav-toggle').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const targetList = btn.nextElementSibling; 
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      if(targetList) targetList.style.display = expanded ? 'none' : 'block';
    });
  });

  const contactForm = document.getElementById('contactForm');
  if(contactForm){
    contactForm.addEventListener('submit', (e)=>{
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const message = document.getElementById('message').value.trim();
      if(!name || !message){
        alert('Please provide your name and message before submitting.');
        return;
      }
     
      alert('Thanks '+name+"! Your message was received (simulation).");
      contactForm.reset();
    });
  }
});