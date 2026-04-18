import pizza1 from './pizza1.png'
import pizza2 from './pizza2.jpg'
import pizza3 from './pizza3.png'

export function loadMenu() {
  const content = document.getElementById('content');
  content.innerHTML = `
            <div class="menu">
                <div class="pizza">
                    <h1 class="Pizza">Pizza</h1>
                    <div class="margherita">
                        <img src="${pizza1}" alt="Pizza Margherita">
                        <p>Margherita</p>
                        <p>$12</p>
                    </div>

                    <div class="quattro">
                        <img src="${pizza2}" alt="Quattro Formaggi">
                        <p>Quattro Formaggi</p>
                        <p>$15</p>
                    </div>

                    <div class="diavola">
                        <img src="${pizza3}" alt="Pizza Diavola">
                        <p>Diavola</p>
                        <p>$14</p>
                    </div>
                </div>
            </div>
  `;
}