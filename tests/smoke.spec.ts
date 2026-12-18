import { test, expect } from '@mobilewright/test';
import { GeneralStorePage } from '../pages/GeneralStorePage';

test('app launches', async ({ screen }) => {
  const generalStore = new GeneralStorePage(screen);

  await expect(generalStore.title).toBeVisible();
});
