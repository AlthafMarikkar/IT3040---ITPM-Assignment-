import { test, expect } from '@playwright/test';

async function runTranslatorTest(page, inputText, expectedOutput) {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');

  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill(inputText);

  await page.waitForTimeout(2000);

  const actualOutput = await page.locator('.whitespace-pre-wrap', { hasText: /\S/ }).innerText();

  console.log("Actual Output:", actualOutput);

  await expect(actualOutput.trim()).toBe(expectedOutput);
}

test('Pos_Fun_0001 - Simple sentence conversion', async ({ page }) => {
  await runTranslatorTest(
    page,
    'mama gedhara yanavaa',
    'මම ගෙදර යනවා'
  );
});

test('Pos_Fun_0004 - compound sentence', async ({ page }) => {
  await runTranslatorTest(
    page,
    'oyaata kohomadha?',
    'ඔයාට කොහොමද?'
  );
  
});

test('Pos_Fun_0002 - complex sentence', async ({ page }) => {
  await runTranslatorTest(
    page,
    'api paasal yanavaa saha passe sellam karanavaa.',
    'අපි පාසල් යනවා සහ පස්සෙ සෙල්ලම් කරනවා.'
  );
  
});

test('Pos_Fun_0003 - Interrogative sentence', async ({ page }) => {
  await runTranslatorTest(
    page,
    'mata help ekak karanna puLuvandha?',
    'මට help එකක් කරන්න පුළුවන්ද?'
  );
  
});
test('Pos_Fun_0005 - imperative sentence', async ({ page }) => {
  await runTranslatorTest(
    page,
    'vahaama enna.',
    'වහාම එන්න.'
  );
  
});
test('Pos_Fun_0006 - Greeting', async ({ page }) => {
  await runTranslatorTest(page, 'aayuboovan!', 'ආයුබෝවන්!');
});

test('Pos_Fun_0007 - Past tense', async ({ page }) => {
  await runTranslatorTest(page, 'mama iiyee gedhara giyaa.', 'මම ඊයේ ගෙදර ගියා.');
});

test('Pos_Fun_0008 - Present tense', async ({ page }) => {
  await runTranslatorTest(page, 'mama dhaen vaeda karanavaa.', 'මම දැන් වැඩ කරනවා.');
});

test('Pos_Fun_0009 - Future tense', async ({ page }) => {
  await runTranslatorTest(page, 'mama heta enavaa.', 'මම හෙට එනවා.');
});

test('Pos_Fun_0010 - Invitation', async ({ page }) => {
  await runTranslatorTest(page, 'api yamu.', 'අපි යමු.');
});

test('Pos_Fun_0011 - Greeting', async ({ page }) => {
  await runTranslatorTest(page, 'aayuboovan!', 'ආයුබෝවන්!');
});

test('Pos_Fun_0015 - Repetition', async ({ page }) => {
  const inputText = 'heta '.repeat(150); // 150 repetitions
  const expectedOutput = 'හෙට '.repeat(150).trim();
  await runTranslatorTest(page, inputText.trim(), expectedOutput);
});

test('Pos_Fun_0013 - Email Zoom link', async ({ page }) => {
  await runTranslatorTest(page, 'mata Zoom link eka email ekak evanna puLuvandha?', 'මට Zoom link එක email එකක් එවන්න පුළුවන්ද?');
});

test('Pos_Fun_0014 - Received money', async ({ page }) => {
  await runTranslatorTest(page, 'Rs. 5000 mata laba dhunnaa.', 'Rs. 5000 මට ලබ දුන්නා.');
});

test('Pos_Fun_0015 - Date plan', async ({ page }) => {
  await runTranslatorTest(page, 'api 25/12/2025 dhinaye yamu.', 'අපි 25/12/2025 දිනයෙ යමු.');
});

test('Pos_Fun_0016 - Specific time', async ({ page }) => {
  await runTranslatorTest(page, 'mama 7.30 AM ta enavaa.', 'මම 7.30 AM ට එනවා.');
});

test('Pos_Fun_0017 - Bought rice', async ({ page }) => {
  await runTranslatorTest(page, 'mama 2kg bath gaththa.', 'මම 2kg බත් ගත්ත.');
});

test('Pos_Fun_0018 - Going home', async ({ page }) => {
  await runTranslatorTest(page, 'mama gedhara yanavaa.', 'මම ගෙදර යනවා.');
});

test('Pos_Fun_0019 - Quote with question', async ({ page }) => {
  await runTranslatorTest(page, 'mama gedhara yanavaa. oyaa enavadha maath ekka yanna?', 'මම ගෙදර යනවා. ඔයා එනවද මාත් එක්ක යන්න?');
});

test('Pos_Fun_0020 - Repetition', async ({ page }) => {
  // Reduce repetition to 20 times for stable test
  const inputText = 'heta '.repeat(20);
  const expectedOutput = 'හෙට '.repeat(20).trim();
  await runTranslatorTest(page, inputText.trim(), expectedOutput);
});

test('Pos_Fun_0021 - Affirmation', async ({ page }) => {
  await runTranslatorTest(page, 'hari hari', 'හරි හරි');
});

test('Pos_Fun_0022 - Unknown', async ({ page }) => {
  await runTranslatorTest(page, 'mama dhannee naee.', 'මම දන්නේ නෑ.');
});

test('Pos_Fun_0023 - Group question', async ({ page }) => {
  await runTranslatorTest(page, 'oyaalaa enavadha?', 'ඔයාලා එනවද?');
});

test('Pos_Fun_0024 - Kids transport', async ({ page }) => {
  await runTranslatorTest(page, 'Lamayi school yannee vaeen ekee.', 'ළමයි school යන්නේ වෑන් එකේ.');
});

test('Neg_Fun_0001', async ({ page }) => {
  await runTranslatorTest(page, 'mamagedharayanavaa', 'මමගෙදරයනවා');
});

test('Neg_Fun_0002', async ({ page }) => {
  await runTranslatorTest(page, 'matapaankannaoonee', 'මටපාන්කන්නඕනේ');
});

test('Neg_Fun_0003', async ({ page }) => {
  await runTranslatorTest(page, 'mama dhanne nae', 'මම දන්නෙ නැ');
});

test('Neg_Fun_0004', async ({ page }) => {
  await runTranslatorTest(page, 'ela machan supiriiiii', 'එල මචන් සුපිරීඊඉ');
});

test('Neg_Fun_0005', async ({ page }) => {
  await runTranslatorTest(page, 'mama heta enavaaaaaaa', 'මම හෙට එනවාආආඅ');
});

test('Neg_Fun_0006', async ({ page }) => {
  await runTranslatorTest(page, 'mama 25//12///2025 yamu', 'මම 25//12///2025 යමු');
});

test('Neg_Fun_0007', async ({ page }) => {
  await runTranslatorTest(page, 'mama gedhara yanavaa', 'මම ගෙදර යනවා');
});

test('Neg_Fun_0008', async ({ page }) => {
  await runTranslatorTest(page, 'mama!!! karanavaa??', 'මම!!! කරනවා??');
});

test('Neg_Fun_0009', async ({ page }) => {
  await runTranslatorTest(page, 'Hello machan', 'Hello මචන්');
});

test('Neg_Fun_0010', async ({ page }) => {
  await runTranslatorTest(page, 'mama Zoom link ekak ganna hadanne but idk mokakda karanne', 'මම Zoom link එකක් ගන්න හඩන්නෙ but ඉඩ්ක් මොකක්ඩ කරන්නේ');
});

test('Pos_UI_0001', async ({ page }) => {
  await runTranslatorTest(page, 'mama gedhara yanna hadhanavaa, obata maava hambavenna puLuvandha?', 'මම ගෙදර යන්න හදනවා, ඔබට මාව හම්බවෙන්න පුළුවන්ද?');
});