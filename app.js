document.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  if (!nav) return;
  if (window.scrollY > 0) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

function attachAjaxForm(selector, feedbackId) {
  const form = document.querySelector(selector);
  if (!form) return;

  form.addEventListener('submit', async function (e) {
    e.preventDefault();

    const submitBtn = form.querySelector('button[type="submit"]');
    const feedbackEl = document.getElementById(feedbackId);
    const originalText = submitBtn ? submitBtn.textContent : '';

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
    }
    if (feedbackEl) {
      feedbackEl.className = 'mt-3 small d-none';
      feedbackEl.textContent = '';
    }

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
      });

      const data = await response.json().catch(() => ({
        ok: response.ok,
        message: response.ok ? 'Submitted successfully!' : 'Something went wrong. Please try again.',
      }));

      if (feedbackEl) {
        feedbackEl.textContent = data.message || (data.ok ? 'Success!' : 'Request failed.');
        feedbackEl.className = `mt-3 small alert ${data.ok ? 'alert-success' : 'alert-danger'} py-2 px-3 mb-0`;
      } else {
        alert(data.message || (data.ok ? 'Success!' : 'Request failed.'));
      }

      if (data.ok) {
        form.reset();
      }
    } catch {
      if (feedbackEl) {
        feedbackEl.textContent = 'Network error. Please try again.';
        feedbackEl.className = 'mt-3 small alert alert-danger py-2 px-3 mb-0';
      } else {
        alert('Network error. Please try again.');
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    }
  });
}

attachAjaxForm('form[action="newsletter.php"]', 'newsletter-feedback');
attachAjaxForm('form[action="submit.php"]', 'contact-feedback');

function toggleChat() {
  const chat = document.getElementById('chat-widget');
  if (!chat) return;
  chat.style.display = chat.style.display === 'flex' ? 'none' : 'flex';
}

function handleKey(event) {
  if (event.key === 'Enter') {
    sendMessage();
  }
}

function sendMessage() {
  const input = document.getElementById('user-input');
  if (!input) return;
  const message = input.value.trim();
  if (!message) return;

  addMessage('user', message);
  input.value = '';

  setTimeout(() => {
    const response = getBotResponse(message);
    addMessage('bot', response);
  }, 600);
}

function addMessage(sender, text) {
  const chatBody = document.getElementById('chat-body');
  if (!chatBody) return;
  const msgDiv = document.createElement('div');
  msgDiv.className = sender === 'user' ? 'user-message' : 'bot-message';
  msgDiv.textContent = text;
  chatBody.appendChild(msgDiv);
  chatBody.scrollTop = chatBody.scrollHeight;
}

function getBotResponse(userMsg) {
  const lower = userMsg.toLowerCase();
  if (lower.includes('hello') || lower.includes('hi')) {
    return 'Hello! How can I assist you with your trip today?';
  } else if (lower.includes('price') || lower.includes('offer') || lower.includes('discount')) {
    return 'We currently have a 20% discount on family bookings! Send us a message in the Contact section for a custom quote.';
  } else if (lower.includes('destination') || lower.includes('manali') || lower.includes('ooty') || lower.includes('tawang')) {
    return 'Our top destinations are Manali, Tawang, and Ooty. Which one are you interested in?';
  } else if (lower.includes('support') || lower.includes('contact')) {
    return 'Our support team is available 24/7 via the Contact form below or at info@travelexplorer.com.';
  } else {
    return 'Thanks for reaching out! Use the Contact form below and our travel team will get back to you soon.';
  }
}
