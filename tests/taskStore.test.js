import { expect, test } from 'vitest';
import { createTask, updateTask, toggleTaskCompletion } from '../public/taskstore.js';

test('V1: tehtävän voi luoda ilman kuvausta', () => {
  const tiedot = {
    topic: 'Palauta kurssitehtävä',
    priority: 'medium',
    status: 'todo',
    description: '',
  };

  const tehtava = createTask(tiedot, 1000);

  expect(tehtava).toMatchObject({
    ...tiedot,
    completed: false,
  });
  expect(tehtava.id).toEqual(expect.any(String));
  expect(tehtava.id.length).toBeGreaterThan(0);
});

test('V3: muokkaaminen päivittää tehtävän tiedot ja säilyttää tunnisteen', () => {
  const alkuperainen = {
    id: 'tehtava-1',
    topic: 'Tee harjoitus',
    priority: 'low',
    status: 'todo',
    description: '',
    completed: false,
    createdAt: 1000,
    updatedAt: 1000,
  };

  const muutokset = {
    topic: 'Viimeistele harjoitus',
    priority: 'high',
    status: 'in-progress',
    description: 'Tarkista vielä testitulokset.',
  };

  const muokattu = updateTask(alkuperainen, muutokset, 2000);

  expect(muokattu).toMatchObject({
    ...muutokset,
    id: alkuperainen.id,
    createdAt: 1000,
    updatedAt: 2000,
  });
});

test('V4: Complete merkitsee keskeneräisen tehtävän valmiiksi', () => {
  const tehtava = { status: 'todo', completed: false };

  const tulos = toggleTaskCompletion(tehtava, 1000);

  expect(tulos.status).toBe('done');
  expect(tulos.completed).toBe(true);
});

test('V4: Undo palauttaa valmiin tehtävän keskeneräiseksi', () => {
  const tehtava = { status: 'done', completed: true };

  const tulos = toggleTaskCompletion(tehtava, 2000);

  expect(tulos.status).toBe('todo');
  expect(tulos.completed).toBe(false);
});

