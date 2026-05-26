// Плавный скролл по якорям меню
for (const link of document.querySelectorAll('a[href^="#"]')) {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    document.querySelector('.nav')?.classList.remove('is-open');
  });
}

// Мобильное меню
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav');
burger?.addEventListener('click', () => {
  const opened = nav.classList.toggle('is-open');
  burger.setAttribute('aria-expanded', String(opened));
});

// Модальное окно заявки
const modal = document.getElementById('modal');
for (const btn of document.querySelectorAll('.js-open-modal')) {
  btn.addEventListener('click', () => modal?.classList.add('is-open'));
}
document.querySelector('.modal__close')?.addEventListener('click', () => modal?.classList.remove('is-open'));
modal?.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('is-open'); });

// Простая маска телефона: +7 (XXX) XXX-XX-XX
const maskPhone = (value) => {
  const digits = value.replace(/\D/g, '').replace(/^8/, '7').slice(0, 11);
  const d = digits.padEnd(11, '_').split('');
  return `+7 (${d[1]}${d[2]}${d[3]}) ${d[4]}${d[5]}${d[6]}-${d[7]}${d[8]}-${d[9]}${d[10]}`.replace(/[_\-\s\(\)]+$/, '');
};
for (const phoneInput of document.querySelectorAll('input[name="phone"]')) {
  phoneInput.addEventListener('input', () => {
    phoneInput.value = maskPhone(phoneInput.value);
  });
}

// Раскрывающийся FAQ реализован на <details> / <summary> (нативно)

// Валидация формы + заглушка отправки
for (const form of document.querySelectorAll('.js-form')) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.querySelector('[name="name"]');
    const phone = form.querySelector('[name="phone"]');
    const object = form.querySelector('[name="object"]');
    const privacy = form.querySelector('[name="privacy"]');
    const msg = form.querySelector('.form-message');

    const validPhone = /\+7\s?\(\d{3}\)\s?\d{3}-\d{2}-\d{2}/.test(phone.value);
    if (!name.value.trim() || !validPhone || !object.value || !privacy.checked) {
      msg.textContent = 'Проверьте поля: имя, телефон, тип объекта и согласие на обработку данных.';
      msg.style.color = '#a51d2d';
      return;
    }

    msg.textContent = 'Заявка подготовлена. Подключите обработчик формы или CRM-интеграцию.';
    msg.style.color = '#1f6f43';
    form.reset();
  });
}
