(function ($) {
    "use strict";

    // Sticky Navbar
    $(window).scroll(function () {
        if ($(this).scrollTop() > 40) {
            $('.navbar').addClass('sticky-top');
        } else {
            $('.navbar').removeClass('sticky-top');
        }
    });


    
    // Dropdown on mouse hover
    $(document).ready(function () {
        function toggleNavbarMethod() {
            if ($(window).width() > 992) {
                $('.navbar .dropdown').on('mouseover', function () {
                    $('.dropdown-toggle', this).trigger('click');
                }).on('mouseout', function () {
                    $('.dropdown-toggle', this).trigger('click').blur();
                });
            } else {
                $('.navbar .dropdown').off('mouseover').off('mouseout');
            }
        }
        toggleNavbarMethod();
        $(window).resize(toggleNavbarMethod);
    });
    
    
    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 100) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });


    // Testimonials carousel
    $(".testimonial-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        items: 1,
        dots: false,
        nav : true,
        loop: true,
        navText : [
            '<i class="bi bi-arrow-left"></i>',
            '<i class="bi bi-arrow-right"></i>'
        ]
    });
    
})(jQuery);


document.addEventListener("DOMContentLoaded", function () {
    const swatchGrid = document.getElementById('swatchGrid');
    const hexVal = document.getElementById('hexVal');
    const rgbVal = document.getElementById('rgbVal');
    const hslVal = document.getElementById('hslVal');
    const mixedColorBox = document.getElementById('mixedColorBox');
    const swatches = [];

    window.addSwatch = function (defaultColor = '#ff0000') {
      const swatch = document.createElement('div');
      swatch.className = 'swatch';
      swatch.style.backgroundColor = defaultColor;

      const colorInput = document.createElement('input');
      colorInput.type = 'color';
      colorInput.value = defaultColor;

      colorInput.addEventListener('input', () => {
        swatch.style.backgroundColor = colorInput.value;
        updateMixedColor();
      });

      const tools = document.createElement('div');
      tools.className = 'tools';

      const penIcon = document.createElement('i');
      penIcon.className = 'fas fa-pen';
      penIcon.addEventListener('click', () => colorInput.click());

      const trashIcon = document.createElement('i');
      trashIcon.className = 'fas fa-trash';
      trashIcon.addEventListener('click', () => {
        const index = swatches.indexOf(colorInput);
        if (index !== -1) swatches.splice(index, 1);
        swatch.remove();
        updateMixedColor();
      });

      tools.appendChild(penIcon);
      tools.appendChild(trashIcon);

      swatch.appendChild(colorInput);
      swatch.appendChild(tools);
      swatchGrid.appendChild(swatch);
      swatches.push(colorInput);

      updateMixedColor();
    };

    function updateMixedColor() {
      if (swatches.length === 0) return;

      let r = 0, g = 0, b = 0;
      swatches.forEach(input => {
        const { r: red, g: green, b: blue } = hexToRgb(input.value);
        r += red;
        g += green;
        b += blue;
      });

      r = Math.round(r / swatches.length);
      g = Math.round(g / swatches.length);
      b = Math.round(b / swatches.length);

      const hex = rgbToHex(r, g, b);
      const hsl = rgbToHsl(r, g, b);

      mixedColorBox.style.backgroundColor = hex;
      hexVal.textContent = hex;
      rgbVal.textContent = `${r} ${g} ${b}`;
      hslVal.textContent = `${Math.round(hsl.h)}deg ${Math.round(hsl.s * 100)}% ${Math.round(hsl.l * 100)}%`;

      // Apply to wall tint immediately
      if (window.updateWallColor) {
        window.updateWallColor(hex);
      }
    }

    function hexToRgb(hex) {
      const bigint = parseInt(hex.slice(1), 16);
      return {
        r: (bigint >> 16) & 255,
        g: (bigint >> 8) & 255,
        b: bigint & 255
      };
    }

    function rgbToHex(r, g, b) {
      return "#" + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('');
    }

    function rgbToHsl(r, g, b) {
      r /= 255; g /= 255; b /= 255;
      const max = Math.max(r, g, b), min = Math.min(r, g, b);
      let h = 0, s = 0, l = (max + min) / 2;

      if (max !== min) {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        switch (max) {
          case r: h = (g - b) / d + (g < b ? 6 : 0); break;
          case g: h = (b - r) / d + 2; break;
          case b: h = (r - g) / d + 4; break;
        }
        h *= 60;
      }

      return { h, s, l };
    }

    // Load default swatches
    ['#ff0000', '#ffa500', '#ffff00', '#008000', '#0000ff', '#800080', '#ee82ee'].forEach(addSwatch);
  });

  document.addEventListener("DOMContentLoaded", () => {
    const wallImage = document.getElementById("wallImage");
    const wallTint = document.getElementById("wallTint");
    const fileInput = document.getElementById("wallUpload");
    const uploadBtn = document.getElementById("uploadBtn");
    const dropArea = document.getElementById("dropArea");

    // Upload via button
    uploadBtn.addEventListener("click", () => fileInput.click());

    // File input change
    fileInput.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (ev) => wallImage.src = ev.target.result;
            reader.readAsDataURL(file);
        }
    });

    // Drag & drop upload
    dropArea.addEventListener("dragover", (e) => {
        e.preventDefault();
        dropArea.style.border = "2px dashed #007bff";
    });
    dropArea.addEventListener("dragleave", () => {
        dropArea.style.border = "none";
    });
    dropArea.addEventListener("drop", (e) => {
        e.preventDefault();
        dropArea.style.border = "none";
        const file = e.dataTransfer.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (ev) => wallImage.src = ev.target.result;
            reader.readAsDataURL(file);
        }
    });

    // Sample images click
    document.querySelectorAll(".sample-img").forEach(img => {
        img.addEventListener("click", () => {
            wallImage.src = img.src;
            // Reapply current mixer color
            const color = document.getElementById("hexVal").textContent;
            updateWallColor(color);
        });
    });

    // Function to update wall color
    window.updateWallColor = function (color) {
        wallTint.style.backgroundColor = color;
    }
});