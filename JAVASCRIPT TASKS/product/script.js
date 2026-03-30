document.addEventListener("DOMContentLoaded", () => {
    let cartCount = 0;
  
    // Update the cart count display
    const cartCountElement = document.querySelector(".cart-count");
  
    // Function to update the cart count
    const updateCartCount = () => {
      cartCountElement.textContent = cartCount;
    };
  
    // Add event listeners to all "Add to Cart" buttons
    const addToCartButtons = document.querySelectorAll(".add-to-cart");
    addToCartButtons.forEach((button) => {
      button.addEventListener("click", () => {
        cartCount++; // Increment the cart count when an item is added
        updateCartCount(); // Update the cart count display
      });
    });
  
    // Switch layout on toggle button click
    const layoutToggleButton = document.querySelector(".layout-toggle");
    const container = document.querySelector(".container");
  
    layoutToggleButton.addEventListener("click", () => {
      container.classList.toggle("vertical");
      const icon = layoutToggleButton.querySelector("i");
      // Toggle the icon based on the layout state
      if (container.classList.contains("vertical")) {
        icon.classList.remove("fa-toggle-off");
        icon.classList.add("fa-toggle-on");
      } else {
        icon.classList.remove("fa-toggle-on");
        icon.classList.add("fa-toggle-off");
      }
    });
  });
  