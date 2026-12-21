/* ==========================================================================
   Fluxia — interacciones y animaciones
   Bibliotecas (en assets/vendor): GSAP 3.13 + ScrollTrigger + SplitText, Lenis 1.3
   ========================================================================== */

/**
 * CONFIGURACIÓN DEL FORMULARIO
 * - Dejá FORM_ENDPOINT vacío para enviar las consultas por correo (mailto)
 *   a la dirección configurada en el atributo action del formulario.
 * - Para recibirlas sin abrir el cliente de correo, pegá acá la URL de tu
 *   endpoint: Formspree (https://formspree.io/f/xxxxxxx), un webhook de
 *   Make / n8n / Zapier, o tu propia API. Se envía un POST con JSON.
 */
const FORM_ENDPOINT = "";

(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.remove("no-js");

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasGsap = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
  var lenis = null;

  /* ---------- Año del footer ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* ---------- Scroll suave (Lenis) ---------- */
  function headerHeight() {
    return parseInt(getComputedStyle(root).getPropertyValue("--header-h"), 10) || 68;
  }

  if (!reduceMotion && typeof window.Lenis !== "undefined") {
    lenis = new window.Lenis({
      duration: 1.1,
      anchors: { offset: -(headerHeight() + 8) },
      autoRaf: !hasGsap
    });
    if (hasGsap) {
      lenis.on("scroll", window.ScrollTrigger.update);
      window.gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
      window.gsap.ticker.lagSmoothing(0);
    }
  }

  /* ---------- Header y barra móvil según scroll ---------- */
  var header = document.querySelector(".site-header");
  var mobileBar = document.querySelector(".mobile-bar");
  var contactSection = document.getElementById("contacto");
  var contactVisible = false;

  if (contactSection && "IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      contactVisible = entries[0].isIntersecting;
      onScroll();
    }, { threshold: 0.05 }).observe(contactSection);
  }

  function onScroll() {
    var y = window.scrollY;
    if (header) header.classList.toggle("is-scrolled", y > 10);
    if (mobileBar) mobileBar.classList.toggle("is-visible", y > 480 && !contactVisible && !document.body.classList.contains("menu-open"));
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Menú móvil accesible ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");

  function setMenu(open) {
    if (!toggle || !nav) return;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
    if (lenis) { open ? lenis.stop() : lenis.start(); }
    onScroll();
    if (open && hasGsap && !reduceMotion) {
      window.gsap.fromTo(nav.querySelectorAll(".nav-list li, .btn"),
        { y: 24, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.5, stagger: 0.05, ease: "power3.out", delay: 0.05 });
    }
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", function (e) {
      var link = e.target.closest("a");
      if (!link || toggle.getAttribute("aria-expanded") !== "true") return;
      var hash = link.getAttribute("href");
      setMenu(false);
      if (hash && hash.charAt(0) === "#" && hash.length > 1) {
        var target = document.querySelector(hash);
        if (target) {
          e.preventDefault();
          if (lenis) {
            lenis.scrollTo(target, { offset: -(headerHeight() + 8), force: true });
          } else {
            target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
          }
          history.replaceState(null, "", hash);
        }
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        toggle.focus();
      }
    });
    window.matchMedia("(min-width: 980px)").addEventListener("change", function (mq) {
      if (mq.matches) {
        setMenu(false);
        nav.querySelectorAll(".nav-list li, .btn").forEach(function (el) { el.style.cssText = ""; });
      }
    });
  }

  /* ---------- Animaciones ---------- */
  function showAll() {
    if (window.__fxT) clearTimeout(window.__fxT);
    root.classList.add("anim-off");
  }

  if (!hasGsap || reduceMotion) {
    showAll();
  } else {
    var gsap = window.gsap;
    var plugins = [window.ScrollTrigger];
    if (window.SplitText) plugins.push(window.SplitText);
    gsap.registerPlugin.apply(gsap, plugins);
    gsap.defaults({ ease: "power3.out", duration: 0.9 });

    var startAnimations = function () {
      if (window.__fxT) clearTimeout(window.__fxT);
      // Títulos que se arman palabra por palabra
      document.querySelectorAll('[data-anim="split"]').forEach(function (el) {
        gsap.set(el, { autoAlpha: 1 });
        if (!window.SplitText) {
          gsap.from(el, { y: 30, autoAlpha: 0, scrollTrigger: { trigger: el, start: "top 88%" } });
          return;
        }
        var split = window.SplitText.create(el, { type: "words", mask: "words", wordsClass: "w" });
        // Mantener el degradé en cada palabra
        el.querySelectorAll(".grad-text .w").forEach(function (w) { w.classList.add("grad-text"); });
        el.querySelectorAll(".grad-text").forEach(function (g) {
          if (!g.classList.contains("w")) g.classList.remove("grad-text");
        });
        var inHero = !!el.closest(".hero");
        gsap.from(split.words, {
          yPercent: 110,
          duration: 1,
          stagger: 0.06,
          ease: "expo.out",
          delay: inHero ? 0.15 : 0,
          scrollTrigger: inHero ? null : { trigger: el, start: "top 88%" }
        });
      });

      // Aparición suave
      document.querySelectorAll('[data-anim="fade"]').forEach(function (el) {
        var inHero = !!el.closest(".hero");
        gsap.fromTo(el, { y: 26, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1,
          delay: inHero ? 0.45 : 0,
          scrollTrigger: inHero ? null : { trigger: el, start: "top 90%" }
        });
      });

      // Grupos en cascada (tarjetas, pasos)
      document.querySelectorAll('[data-anim="stagger"]').forEach(function (group) {
        gsap.set(group, { autoAlpha: 1 });
        gsap.fromTo(group.children, { y: 50, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1,
          stagger: 0.12,
          scrollTrigger: { trigger: group, start: "top 85%" }
        });
      });

      // Teléfono del hero: entra y la conversación se escribe sola
      var phone = document.querySelector('[data-anim="phone"]');
      if (phone) {
        var bubbles = phone.querySelectorAll(".bubble");
        var tags = phone.querySelectorAll(".tag");
        var chips = phone.querySelectorAll(".float-chip");
        gsap.set(bubbles, { autoAlpha: 0, y: 14, scale: 0.96 });
        gsap.set(tags, { autoAlpha: 0, y: 8 });
        gsap.set(chips, { autoAlpha: 0, scale: 0.8 });
        var tl = gsap.timeline({ delay: 0.6 });
        tl.fromTo(phone, { y: 70, autoAlpha: 0, rotate: -2 }, { y: 0, autoAlpha: 1, rotate: 0, duration: 1.1 })
          .to(bubbles, { autoAlpha: 1, y: 0, scale: 1, duration: 0.45, stagger: 0.7, ease: "back.out(1.6)" }, "-=0.3")
          .to(tags, { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.12 }, "-=0.1")
          .to(chips, { autoAlpha: 1, scale: 1, duration: 0.6, stagger: 0.25, ease: "back.out(1.8)" }, "-=0.6");

        // Flotación continua y parallax suave
        gsap.to(chips, { y: -10, duration: 2.4, repeat: -1, yoyo: true, ease: "sine.inOut", stagger: 0.6, delay: 4 });
        gsap.to(phone, {
          yPercent: -6,
          ease: "none",
          scrollTrigger: { trigger: phone, start: "top bottom", end: "bottom top", scrub: true }
        });
      }

      // Foto de las fundadoras: aparece con un leve zoom
      var photo = document.querySelector('[data-anim="photo"]');
      if (photo) {
        gsap.fromTo(photo, { autoAlpha: 0, y: 40, scale: 0.96 }, {
          autoAlpha: 1, y: 0, scale: 1, duration: 1.1,
          scrollTrigger: { trigger: photo, start: "top 85%" }
        });
        var img = photo.querySelector("img");
        if (img) {
          gsap.fromTo(img, { scale: 1.12 }, {
            scale: 1, ease: "none",
            scrollTrigger: { trigger: photo, start: "top bottom", end: "bottom top", scrub: true }
          });
        }
      }

      // Auroras que se mueven con el scroll
      document.querySelectorAll(".aurora").forEach(function (a) {
        gsap.to(a, {
          yPercent: 18,
          ease: "none",
          scrollTrigger: { trigger: a.parentElement, start: "top top", end: "bottom top", scrub: true }
        });
      });

      window.ScrollTrigger.refresh();
    };

    // Esperar a las tipografías para que SplitText mida bien las palabras
    if (document.fonts && document.fonts.ready) {
      var done = false;
      var go = function () { if (!done) { done = true; startAnimations(); } };
      document.fonts.ready.then(go);
      setTimeout(go, 1200);
    } else {
      startAnimations();
    }
  }

  /* ---------- Formulario de contacto ---------- */
  var form = document.getElementById("contact-form");
  if (!form) return;

  var status = document.getElementById("form-status");
  var submitBtn = form.querySelector('button[type="submit"]');
  var serviceSelect = document.getElementById("f-servicio");
  var contactEmail = (form.getAttribute("action") || "").replace(/^mailto:/i, "");

  // Botones que preseleccionan un servicio en el formulario
  document.querySelectorAll("[data-service]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (serviceSelect) serviceSelect.value = btn.getAttribute("data-service");
    });
  });

  var rules = {
    nombre: function (v) { return v.trim().length >= 2 || "Ingresá tu nombre."; },
    empresa: function (v) { return v.trim().length >= 2 || "Ingresá el nombre de tu empresa o negocio."; },
    email: function (v) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || "Ingresá un email válido.";
    },
    whatsapp: function (v) {
      var digits = v.replace(/\D/g, "");
      return (digits.length >= 8 && digits.length <= 15) || "Ingresá un número de WhatsApp válido, con código de área.";
    },
    servicio: function (v) { return v !== "" || "Elegí el servicio que te interesa."; },
    mensaje: function (v) { return v.trim().length >= 10 || "Contanos un poco más (mínimo 10 caracteres)."; },
    consentimiento: function (_v, el) { return el.checked || "Necesitamos tu consentimiento para responderte."; }
  };

  function setError(el, msg) {
    var field = el.closest(".field");
    var errId = el.getAttribute("aria-describedby");
    var errEl = errId ? document.getElementById(errId) : null;
    if (field) field.classList.toggle("has-error", !!msg);
    el.setAttribute("aria-invalid", msg ? "true" : "false");
    if (errEl) errEl.textContent = msg || "";
  }

  function validateField(el) {
    var rule = rules[el.name];
    if (!rule) return true;
    var result = rule(el.value, el);
    setError(el, result === true ? "" : result);
    return result === true;
  }

  Object.keys(rules).forEach(function (name) {
    var el = form.elements[name];
    if (!el) return;
    var evt = el.type === "checkbox" || el.tagName === "SELECT" ? "change" : "blur";
    el.addEventListener(evt, function () { validateField(el); });
    el.addEventListener("input", function () {
      if (el.getAttribute("aria-invalid") === "true") validateField(el);
    });
  });

  function showStatus(type, msg) {
    status.className = "form-status is-visible " + type;
    status.textContent = msg;
  }

  function collect() {
    return {
      nombre: form.elements.nombre.value.trim(),
      empresa: form.elements.empresa.value.trim(),
      email: form.elements.email.value.trim(),
      whatsapp: form.elements.whatsapp.value.trim(),
      servicio: form.elements.servicio.value,
      mensaje: form.elements.mensaje.value.trim(),
      origen: window.location.href,
      fecha: new Date().toISOString()
    };
  }

  function sendByMail(data) {
    var subject = "Consulta web: " + data.servicio + " — " + data.empresa;
    var body =
      "Nombre: " + data.nombre + "\n" +
      "Empresa: " + data.empresa + "\n" +
      "Email: " + data.email + "\n" +
      "WhatsApp: " + data.whatsapp + "\n" +
      "Servicio de interés: " + data.servicio + "\n\n" +
      "Mensaje:\n" + data.mensaje + "\n";
    window.location.href =
      "mailto:" + contactEmail +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    status.className = "form-status";
    status.textContent = "";

    if (form.elements._gotcha && form.elements._gotcha.value) return; // anti-spam

    var firstInvalid = null;
    Object.keys(rules).forEach(function (name) {
      var el = form.elements[name];
      if (el && !validateField(el) && !firstInvalid) firstInvalid = el;
    });
    if (firstInvalid) {
      firstInvalid.focus();
      showStatus("error", "Revisá los campos marcados para poder enviar tu consulta.");
      return;
    }

    var data = collect();

    if (!FORM_ENDPOINT) {
      sendByMail(data);
      showStatus("success", "¡Gracias, " + data.nombre + "! Abrimos tu aplicación de correo con la consulta lista para enviar. Si no se abrió, escribinos directamente a " + contactEmail + ".");
      form.reset();
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Enviando…";

    fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(data)
    })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        showStatus("success", "¡Gracias, " + data.nombre + "! Recibimos tu consulta y te vamos a responder dentro de las próximas 48 horas hábiles.");
        form.reset();
      })
      .catch(function () {
        showStatus("error", "No pudimos enviar tu consulta en este momento. Por favor, escribinos a " + contactEmail + " o por WhatsApp.");
      })
      .finally(function () {
        submitBtn.disabled = false;
        submitBtn.textContent = "Enviar consulta";
      });
  });
})();
