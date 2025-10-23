import { Keyboard } from '@capacitor/keyboard';

const input = document.querySelector('input');
const logs = document.querySelector('ol');

const log = (message) => {
  const log = document.createElement('li');

  log.textContent = message;
  logs.append(log);
};

Keyboard.addListener('keyboardWillShow', () => log('keyboardWillShow'));
Keyboard.addListener('keyboardDidShow',  () => log('keyboardDidShow'));
Keyboard.addListener('keyboardWillHide', () => log('keyboardWillHide'));
Keyboard.addListener('keyboardDidHide',  () => log('keyboardDidHide'));

document.addEventListener('click', (event) => {
  if (!event.composedPath().includes(input)) {
    input.blur();
  }
});