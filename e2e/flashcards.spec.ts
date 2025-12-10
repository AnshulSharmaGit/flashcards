import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('http://localhost:5173/');
});

test('should navigate to Category Selection for Study Mode', async ({ page }) => {
  await page.getByRole('button', { name: 'Study Mode' }).click();
  await expect(page).toHaveURL('http://localhost:5173/select-category/study');
  await expect(page.getByRole('heading', { name: 'Select a Category to Study' })).toBeVisible();
});

test('should navigate to Category Selection for Quiz Mode', async ({ page }) => {
  await page.getByRole('button', { name: 'Quiz Mode' }).click();
  await expect(page).toHaveURL('http://localhost:5173/select-category/quiz');
  await expect(page.getByRole('heading', { name: 'Select a Category to Quiz' })).toBeVisible();
});

test('should have Stats Page button visible on Home Page', async ({ page }) => {
  await expect(page.getByRole('button', { name: 'Stats Page' })).toBeVisible();
});

test('should navigate back from Category Selection to Home Page', async ({ page }) => {
  await page.getByRole('button', { name: 'Study Mode' }).click();
  await expect(page).toHaveURL('http://localhost:5173/select-category/study');

  await page.getByRole('button', { name: 'Back' }).click();
  await expect(page).toHaveURL('http://localhost:5173/');
  await expect(page.getByRole('heading', { name: 'Welcome to Spanish Flashcards!' })).toBeVisible();
});

test('should navigate to Home Page from Category Selection using Go Home button', async ({ page }) => {
  await page.getByRole('button', { name: 'Study Mode' }).click();
  await expect(page).toHaveURL('http://localhost:5173/select-category/study');

  await page.getByRole('button', { name: 'Go Home' }).click();
  await expect(page).toHaveURL('http://localhost:5173/');
  await expect(page.getByRole('heading', { name: 'Welcome to Spanish Flashcards!' })).toBeVisible();
});

test('should navigate to Study Page from Category Selection and display first flashcard', async ({ page }) => {
  await page.getByRole('button', { name: 'Study Mode' }).click();
  await expect(page).toHaveURL('http://localhost:5173/select-category/study');

  await page.getByRole('button', { name: 'Animals' }).click();
  await expect(page).toHaveURL('http://localhost:5173/study/animals');
  await expect(page.getByRole('heading', { name: 'Study Mode: Animals' })).toBeVisible();
  await expect(page.locator('.flashcard-front')).toBeVisible();
  await expect(page.locator('.flashcard-front')).toHaveText(/el gato/i); // Assuming 'el gato' is the first animal card
});

test('should flip flashcard and show answer and action buttons', async ({ page }) => {
  await page.getByRole('button', { name: 'Study Mode' }).click();
  await page.getByRole('button', { name: 'Animals' }).click();

  // Flip the card and wait for flip animation
  await page.locator('.flashcard').click();
  await page.waitForTimeout(700); // Wait for flip animation (0.6s + buffer)
  await expect(page.locator('.flashcard-back')).toBeVisible();
  await expect(page.locator('.flashcard-back')).toHaveText(/the cat/i); // Assuming 'the cat' is the English for 'el gato'
  
  // Wait for buttons to be visible after flip animation - use more specific selector
  const rightButton = page.locator('.flashcard-actions .button-right');
  const wrongButton = page.locator('.flashcard-actions .button-wrong');
  await expect(rightButton).toBeVisible({ timeout: 10000 });
  await expect(wrongButton).toBeVisible({ timeout: 10000 });
  await expect(rightButton).toHaveText(/I got it right/i);
  await expect(wrongButton).toHaveText(/I got it wrong/i);
});

test('should move to next card when marking answer as right', async ({ page }) => {
  await page.getByRole('button', { name: 'Study Mode' }).click();
  await page.getByRole('button', { name: 'Animals' }).click();

  await expect(page.locator('.flashcard-front')).toHaveText(/el gato/i);
  await page.locator('.flashcard').click();
  await page.waitForTimeout(700); // Wait for flip animation
  await page.locator('.flashcard-actions .button-right').click();

  await expect(page.locator('.flashcard-front')).toHaveText(/el perro/i); // Assuming 'el perro' is the second animal card
});

test('should move to next card when marking answer as wrong and track it', async ({ page }) => {
  await page.getByRole('button', { name: 'Study Mode' }).click();
  await page.getByRole('button', { name: 'Animals' }).click();

  await expect(page.locator('.flashcard-front')).toHaveText(/el gato/i);
  await page.locator('.flashcard').click();
  await page.waitForTimeout(700); // Wait for flip animation
  await page.locator('.flashcard-actions .button-wrong').click();

  await expect(page.locator('.flashcard-front')).toHaveText(/el perro/i); // Should move to next card
  // We will verify tracking of incorrect cards via Redo Mode later
});

test('should navigate between cards using Previous and Next buttons', async ({ page }) => {
  await page.getByRole('button', { name: 'Study Mode' }).click();
  await page.getByRole('button', { name: 'Animals' }).click();

  await expect(page.locator('.flashcard-front')).toHaveText(/el gato/i);
  await page.getByRole('button', { name: 'Next' }).click();
  await expect(page.locator('.flashcard-front')).toHaveText(/el perro/i);
  await page.getByRole('button', { name: 'Previous' }).click();
  await expect(page.locator('.flashcard-front')).toHaveText(/el gato/i);
});

test('should navigate back from Study Page to Category Selection', async ({ page }) => {
  await page.getByRole('button', { name: 'Study Mode' }).click();
  await page.getByRole('button', { name: 'Animals' }).click();
  await expect(page).toHaveURL('http://localhost:5173/study/animals');

  await page.getByRole('button', { name: 'Back' }).click();
  await expect(page).toHaveURL('http://localhost:5173/select-category/study');
});

test('should enter Redo Mode and display incorrect cards', async ({ page }) => {
  // First, complete a session with some wrong answers
  await page.getByRole('button', { name: 'Study Mode' }).click();
  await page.getByRole('button', { name: 'Animals' }).click();

  // Mark the first card as wrong
  await page.locator('.flashcard').click();
  await page.waitForTimeout(700); // Wait for flip animation
  await page.locator('.flashcard-actions .button-wrong').click();

  // Mark the second and third cards as right to finish the session
  await page.locator('.flashcard').click();
  await page.waitForTimeout(700); // Wait for flip animation
  await page.locator('.flashcard-actions .button-right').click();
  await page.locator('.flashcard').click();
  await page.waitForTimeout(700); // Wait for flip animation
  await page.locator('.flashcard-actions .button-right').click();

  // Now, we should be on the session complete screen with Redo Wrong Cards button
  await expect(page.getByRole('heading', { name: 'Study session complete!' })).toBeVisible();
  await page.getByRole('button', { name: 'Redo Wrong Cards' }).click();

  await expect(page).toHaveURL('http://localhost:5173/redo');
  await expect(page.getByRole('heading', { name: 'Redo Mode' })).toBeVisible();
  // Verify the incorrect card is displayed (e.g., 'el gato' from earlier)
  await expect(page.locator('.flashcard-front')).toHaveText(/el gato/i);
});

test('should reset incorrect cards and go home from Redo Mode', async ({ page }) => {
  // This test depends on the previous test having populated incorrect cards.
  // For isolated testing, you'd usually mock the context or ensure state setup.
  // For now, assuming Redo Mode is reachable with some incorrect cards.
  await page.getByRole('button', { name: 'Study Mode' }).click();
  await page.getByRole('button', { name: 'Animals' }).click();

  await page.locator('.flashcard').click();
  await page.waitForTimeout(700); // Wait for flip animation
  await page.locator('.flashcard-actions .button-wrong').click();
  await page.locator('.flashcard').click();
  await page.waitForTimeout(700); // Wait for flip animation
  await page.locator('.flashcard-actions .button-right').click();
  await page.locator('.flashcard').click();
  await page.waitForTimeout(700); // Wait for flip animation
  await page.locator('.flashcard-actions .button-right').click();

  await page.getByRole('button', { name: 'Redo Wrong Cards' }).click();
  await expect(page).toHaveURL('http://localhost:5173/redo');
  await expect(page.getByRole('heading', { name: 'Redo Mode' })).toBeVisible();

  // Complete the redo session by marking the card (there should be 1 incorrect card)
  await page.locator('.flashcard').click();
  await page.waitForTimeout(700); // Wait for flip animation
  await page.locator('.flashcard-actions .button-right').click(); // Mark as right to complete session

  // Now the session should be ended and the reset button should be visible
  await expect(page.getByRole('heading', { name: 'Redo session complete!' })).toBeVisible();
  await page.getByRole('button', { name: 'Reset Wrong Cards & Go Home' }).click();
  await expect(page).toHaveURL('http://localhost:5173/');
  await expect(page.getByRole('heading', { name: 'Welcome to Spanish Flashcards!' })).toBeVisible();
});
