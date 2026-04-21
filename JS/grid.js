document.addEventListener("DOMContentLoaded", function () {
   // Selección del área donde estará el cursor flotante y del cursor
   const general = document.querySelector(".general");
   const cursor = document.querySelector(".cursor");

   if (!general || !cursor) {
      return;
   }

   const canUseCustomCursor = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

   // En dispositivos táctiles o sin puntero preciso, desactivamos el cursor personalizado.
   if (!canUseCustomCursor) {
      general.style.cursor = "pointer";
      cursor.style.display = "none";
      return;
   }

   let isInside = false;
   let isScrolling = false;
   let scrollTimer;

   // Mostrar cursor
   general.addEventListener("mouseenter", function () {
      isInside = true;
      if (!isScrolling) {
         cursor.style.display = "block";
      }
   });

   // Ocultar cursor
   general.addEventListener("mouseleave", function () {
      isInside = false;
      cursor.style.display = "none";
   });

   // Oculta temporalmente el cursor cuando se hace scroll para evitar parpadeos visuales.
   function handleScrollLikeAction() {
      isScrolling = true;
      cursor.style.display = "none";

      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(function () {
         isScrolling = false;
         if (isInside) {
            cursor.style.display = "block";
         }
      }, 140);
   }

   general.addEventListener("wheel", handleScrollLikeAction, { passive: true });
   window.addEventListener("scroll", handleScrollLikeAction, { passive: true });

   // Evento ratón donde cogemos coordenadas
   document.addEventListener("mousemove", function (e) {
      if (!isInside || isScrolling) {
         return;
      }

      var rect = general.getBoundingClientRect();
      cursor.style.left = e.clientX - rect.left - cursor.offsetWidth / 2 + "px";
      cursor.style.top = e.clientY - rect.top - cursor.offsetHeight / 2 + "px";
   });
});
