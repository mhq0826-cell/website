// JavaScript for handling Buy button redirects to PayPal
document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".buy-btn");

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      const product = button.getAttribute("data-product");
      const price = button.getAttribute("data-price");

      alert(`You selected: ${product} ($${price})\nRedirecting to PayPal checkout...`);

      const url = `https://www.paypal.com/cgi-bin/webscr?cmd=_xclick&business=YOUR_PAYPAL_EMAIL&item_name=${encodeURIComponent(product)}&amount=${price}&currency_code=USD`;
      window.location.href = url;
    });
  });
});
