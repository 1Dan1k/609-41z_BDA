const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    mainNav.classList.toggle('nav--open');
  });
}

// Переключение между входом и регистрацией (без сервера)
const formTitle = document.getElementById('formTitle');
const formSubtitle = document.getElementById('formSubtitle');
const submitButton = document.getElementById('submitButton');
const switchText = document.getElementById('switchText');
const authForm = document.getElementById('authForm');
const formMessage = document.getElementById('formMessage');
let isRegistration = false;

if (switchText) {
  switchText.addEventListener('click', (event) => {
    if (event.target.id !== 'switchButton') return;

    isRegistration = !isRegistration;
    formTitle.textContent = isRegistration ? 'Создать аккаунт' : 'С возвращением';
    formSubtitle.textContent = isRegistration
      ? 'Зарегистрируйтесь, чтобы начать новый проект.'
      : 'Войдите, чтобы продолжить свой проект.';
    submitButton.textContent = isRegistration ? 'Зарегистрироваться ↗' : 'Войти в аккаунт ↗';
    switchText.innerHTML = isRegistration
      ? 'Уже есть аккаунт? <button class="auth-form__switch-button" type="button" id="switchButton">Войти</button>'
      : 'Нет аккаунта? <button class="auth-form__switch-button" type="button" id="switchButton">Зарегистрироваться</button>';
    formMessage.textContent = '';
  });
}

if (authForm) {
  authForm.addEventListener('submit', (event) => {
    event.preventDefault();
    formMessage.textContent = isRegistration
      ? 'Демо-режим: форма регистрации работает без сервера.'
      : 'Демо-режим: форма входа работает без сервера.';
  });
}

const forgotLink = document.getElementById('forgotLink');
if (forgotLink) {
  forgotLink.addEventListener('click', (event) => {
    event.preventDefault();
    formMessage.textContent = 'Для восстановления пароля в учебной версии сервер не подключён.';
  });
}
