(function () {
  var yr = document.getElementById("yr");
  if (yr) yr.textContent = new Date().getFullYear();

  // Live WAT clock (UTC+1, no DST)
  var clock = document.getElementById("clock");
  function tickClock() {
    if (!clock) return;
    var now = new Date(Date.now() + (60 + new Date().getTimezoneOffset()) * 60000);
    var h = String(now.getHours()).padStart(2, "0");
    var m = String(now.getMinutes()).padStart(2, "0");
    clock.textContent = h + ":" + m;
  }
  tickClock(); setInterval(tickClock, 30000);

  // Ticker duplication for seamless loop
  var ticker = document.getElementById("ticker");
  if (ticker) ticker.innerHTML += ticker.innerHTML;

  // Projects render + filter
  var list = document.getElementById("project-list");
  var data = window.PROJECTS || [];
  function pill(p) {
    var cls = p.tag === "in-build" ? "pill build" : "pill";
    var label = p.status === "shipped" ? "SHIPPED" : "IN BUILD";
    return '<span class="' + cls + '">' + label + "</span>";
  }
  var TRACK_LABEL = { infrastructure: "infrastructure-track", cybersecurity: "cybersecurity-track", cloud: "cloud-track", devops: "devops-track" };
  function matches(p, f) {
    if (f === "all") return true;
    if (f === "shipped") return p.status === "shipped";
    if (f === "in-build") return p.status === "in-build";
    if (f === "infra") return p.track === "infrastructure";
    if (f === "security") return p.track === "cybersecurity";
    if (f === "cloud") return p.track === "cloud";
    if (f === "devops") return p.track === "devops" || p.tag === "devops";
    return p.tag === f || p.track === f;
  }
  function render(f) {
    if (!list) return;
    list.innerHTML = "";
    data.filter(function (p) { return matches(p, f); })
      .forEach(function (p) {
        var row = document.createElement("article");
        row.className = "prow";
        var hasLink = !!p.link;
        var ext = hasLink && p.link.indexOf("http") === 0 ? " target='_blank' rel='noopener'" : "";
        var head = hasLink
          ? "<h3><a href='" + p.link + "'" + ext + ">" + p.title + "</a></h3>"
          : "<h3>" + p.title + "</h3>";
        var go = hasLink
          ? "<a class='pgo' href='" + p.link + "'" + ext + ">open →</a>"
          : "<a class='pgo' href='contact.html'>write-up on request →</a>";
        row.innerHTML =
          "<div><div class='pmeta mono'>" + pill(p) +
          "<span class='dim'>" + (TRACK_LABEL[p.track] || p.track || p.tag) + "</span>" +
          "<span class='dim'>" + p.stack.slice(0, 3).join(" · ") + "</span></div>" +
          head +
          "<p>" + p.blurb + "</p>" +
          "<div class='pstack mono'>" + p.stack.join("  /  ") + "</div></div>" +
          go;
        list.appendChild(row);
      });
    if (!list.children.length) {
      list.innerHTML = "<div class='prow'><p>No projects under this filter yet.</p></div>";
    }
  }
  render("all");
  document.querySelectorAll(".filters button").forEach(function (b) {
    b.addEventListener("click", function () {
      document.querySelectorAll(".filters button").forEach(function (x) { x.classList.remove("on"); });
      b.classList.add("on");
      render(b.dataset.f);
    });
  });

  // Testimonials (real quotes only; LinkedIn fallback when empty)
  var quotes = document.getElementById("quotes");
  if (quotes) {
    var items = window.TESTIMONIALS || [];
    if (!items.length) {
      quotes.innerHTML =
        "<div class='quote-fallback'><p>References and recommendations live on LinkedIn, including SOC 2 program stakeholders and infrastructure colleagues.</p>" +
        "<a class='mono' href='https://www.linkedin.com/in/abraham-aigbokhan-3abb28214/details/recommendations/' target='_blank' rel='noopener'>Read recommendations ↗</a></div>";
    } else {
      quotes.innerHTML = "";
      items.forEach(function (t) {
        var el = document.createElement("figure");
        el.className = "quote";
        el.innerHTML = "<blockquote>“" + t.quote + "”</blockquote>" +
          "<figcaption class='mono'>" + t.name + " · " + t.role + "</figcaption>";
        quotes.appendChild(el);
      });
    }
  }

  // Contact form: no backend, compose a prefilled email instead
  var cform = document.getElementById("contact-form");
  if (cform) {
    cform.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("cf-name").value.trim();
      var email = document.getElementById("cf-email").value.trim();
      var topic = document.getElementById("cf-topic").value;
      var msg = document.getElementById("cf-msg").value.trim();
      var subject = "[" + topic + "] " + name;
      var body = msg + "\n\n- " + name + " <" + email + ">";
      window.location.href = "mailto:abraham.aigbokhan@outlook.com" +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
    });
  }

  // Photo lightbox (every page): click any .photo-zoom-trigger photo to open
  // it centred on screen in one shared popup. Native <dialog> handles Esc and
  // focus return; this wires triggers, the close button, and click-outside.
  var portraitTriggers = document.querySelectorAll(".photo-zoom-trigger");
  if (portraitTriggers.length) {
    var portraitDialog = document.getElementById("portrait-dialog");
    if (!portraitDialog) {
      portraitDialog = document.createElement("dialog");
      portraitDialog.className = "portrait-dialog";
      portraitDialog.id = "portrait-dialog";
      portraitDialog.setAttribute("aria-label", "Portrait of Abraham Nosa Aigbokhan, enlarged");
      portraitDialog.innerHTML =
        '<button type="button" class="portrait-close" aria-label="Close enlarged portrait">×</button>' +
        '<figure class="portrait-figure">' +
        '<img alt="Portrait of Abraham Nosa Aigbokhan" width="400" height="400" />' +
        "<figcaption><strong>Abraham Nosa Aigbokhan</strong>" +
        '<span class="mono dim">ABUJA · REMOTE-FIRST — CLICK OUTSIDE OR PRESS ESC TO CLOSE</span>' +
        "</figcaption></figure>";
      document.body.appendChild(portraitDialog);
    }
    var portraitClose = portraitDialog.querySelector(".portrait-close");
    var portraitImg = portraitDialog.querySelector(".portrait-figure img");
    var activeTrigger = null;
    function closePortrait() {
      if (typeof portraitDialog.close === "function") {
        portraitDialog.close();
      } else {
        portraitDialog.removeAttribute("open");
        if (activeTrigger) {
          activeTrigger.setAttribute("aria-expanded", "false");
          activeTrigger = null;
        }
      }
    }
    portraitTriggers.forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        if (portraitDialog.open) return;
        var triggerImg = trigger.querySelector("img");
        if (triggerImg && portraitImg) {
          portraitImg.src = triggerImg.currentSrc || triggerImg.src;
          portraitImg.alt = triggerImg.alt || "Portrait of Abraham Nosa Aigbokhan";
        }
        activeTrigger = trigger;
        if (typeof portraitDialog.showModal === "function") {
          portraitDialog.showModal();
        } else {
          portraitDialog.setAttribute("open", "");
        }
        trigger.setAttribute("aria-expanded", "true");
        if (portraitClose) portraitClose.focus();
      });
    });
    if (portraitClose) {
      portraitClose.addEventListener("click", closePortrait);
    }
    portraitDialog.addEventListener("click", function (e) {
      if (e.target === portraitDialog) closePortrait();
    });
    portraitDialog.addEventListener("close", function () {
      if (activeTrigger) {
        activeTrigger.setAttribute("aria-expanded", "false");
        activeTrigger = null;
      }
    });
  }

  // Minimal scroll reveal (section heads only, not everything)
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce && "IntersectionObserver" in window) {
    var els = document.querySelectorAll(".sec-head, .terminal, .contact");
    els.forEach(function (el) { el.classList.add("reveal"); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("vis"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  }
})();
