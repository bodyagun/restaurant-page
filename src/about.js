export function loadAbout() {
  const content = document.getElementById('content');
  content.innerHTML = `
              <div class="about">
                <p>We're a small family restaurant in the heart of the city. Rosa started cooking for the neighborhood in 1987 out of a tiny kitchen — today we seat 60 but the recipes haven't changed.</p>
                <div class="address">
                    <p><b>Address:</b> Via Roma 14, Milano</p>
                    <p><b>Phone:</b> +39 02 1234567</p>
                    <p><b>Hours:</b> Mon–Sat 12:00–23:00, Sun 13:00–21:00</p>
                    <p><b>Email:</b> hello@mamarosa.it</p>
                </div>
            </div>
  `;
}