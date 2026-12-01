document.addEventListener('DOMContentLoaded', function () {

  /* --- header : ombre au scroll --- */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('scrolled', window.scrollY > 30);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* --- menu mobile --- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  /* --- FAQ : accordéon --- */
  document.querySelectorAll('.faq-q').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var answer = btn.nextElementSibling;
      var isOpen = btn.classList.contains('open');

      document.querySelectorAll('.faq-q.open').forEach(function (other) {
        other.classList.remove('open');
        other.setAttribute('aria-expanded', 'false');
        if (other.nextElementSibling) other.nextElementSibling.style.display = 'none';
      });

      if (!isOpen) {
        btn.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
        answer.style.display = 'block';
      }
    });
  });

  /* --- formulaire : envoi vers info@belvie.com.py (FormSubmit, sans backend) --- */
  var form = document.querySelector('.quote-form');
  if (form) {
    var status = form.querySelector('.form-status');
    var submitBtn = form.querySelector('button[type="submit"]');

    var setStatus = function (text, ok) {
      if (!status) return;
      status.textContent = text;
      status.classList.toggle('is-error', !ok);
      status.classList.toggle('is-ok', ok);
    };

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      var payload = {};
      new FormData(form).forEach(function (value, key) {
        payload[key] = value;
      });

      var endpoint = form.action.replace('/info@belvie.com.py', '/ajax/info@belvie.com.py');
      var label = submitBtn ? submitBtn.textContent : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Enviando…';
      }
      setStatus('', true);

      fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload)
      })
        .then(function (res) { return res.json(); })
        .then(function (data) {
          if (data && String(data.success) === 'true') {
            form.reset();
            setStatus('Gracias. Tu solicitud fue enviada: te respondemos en menos de 24 horas.', true);
          } else {
            setStatus('No pudimos enviar el formulario. Escríbenos por WhatsApp al +595 994 900 040 o a info@belvie.com.py.', false);
          }
        })
        .catch(function () {
          setStatus('No pudimos enviar el formulario. Escríbenos por WhatsApp al +595 994 900 040 o a info@belvie.com.py.', false);
        })
        .then(function () {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = label;
          }
        });
    });
  }

  /* --- lien actif dans la nav --- */
  var page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav a').forEach(function (link) {
    if (link.getAttribute('href') === page) link.classList.add('is-active');
  });

});
