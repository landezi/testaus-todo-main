import { expect, test } from 'vitest';
import sivu from '../public/index.html?raw';

test('V2: aihe on pakollinen ja saa olla enintään 120 merkkiä', async () => {
  document.body.innerHTML = sivu;
  await import('../public/app.js');

  const aihe = document.querySelector('#topic');
  const lomake = document.querySelector('#task-form');

  expect(aihe.maxLength).toBe(120);

  for (const teksti of ['', '   ']) {
    aihe.value = teksti;
    lomake.dispatchEvent(new Event('submit', { cancelable: true }));
    expect(localStorage.getItem('todo_tasks_v1')).toBeNull();
  }
});