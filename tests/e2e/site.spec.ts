import {test,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
test('home has accessible landmarks and working project link',async({page})=>{
  await page.goto('/');
  await expect(page.getByRole('heading',{level:1})).toContainText('Complex software');
  await expect(page.getByRole('navigation',{name:'Primary navigation'})).toBeVisible();
  await expect(page.getByRole('link',{name:'Explore the source'})).toHaveAttribute('href',/Spiegel-PDF-Studio/);
  const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
  expect(result.violations).toEqual([]);
});
test('gallery theme switches and journal loads',async({page})=>{
  await page.goto('/ui-gallery/');
  await expect(page.getByRole('heading',{name:'Component playground'})).toBeVisible();
  await page.getByRole('button',{name:'Light preview'}).click();
  await expect(page.locator('.demo-shell')).toHaveClass(/mdui-theme-light/);
  await page.goto('/blog/');
  await expect(page.getByRole('heading',{name:/Shadow DOM vs/})).toBeVisible();
});
test('mobile menu provides navigation',async({page})=>{
  await page.setViewportSize({width:390,height:844});
  await page.goto('/');
  await page.getByText('Menu',{exact:true}).click();
  await expect(page.getByRole('navigation',{name:'Mobile navigation'})).toBeVisible();
  await page.getByRole('navigation',{name:'Mobile navigation'}).getByRole('link',{name:'UI Gallery'}).click();
  await expect(page).toHaveURL(/ui-gallery/);
});
