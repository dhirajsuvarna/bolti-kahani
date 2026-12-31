import { $ } from '../dom';

/** Shows a full-screen card over the stage. */
export const showScreen = (kind: string, ...content: (Node | string)[]): void => {
  const card = $('card');
  card.className = `card on ${kind}`;
  card.replaceChildren(...content);
  card.scrollTop = 0;
  card.focus({ preventScroll: true });
};
export const hideScreen = (): void => {
  $('card').className = 'card';
  $('card').replaceChildren();
};
