import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('student setup, inline results, undo, reload and back',async({page})=>{
 await page.goto('/');
 await page.getByLabel('Display name').fill('Local student'); await page.getByLabel('Index or alias').fill('0001');
 await page.getByRole('button',{name:'Start my record',exact:true}).click();
 await expect(page).toHaveURL(/results\/1/);
 await page.getByLabel('IS1101 grade', {exact:true}).selectOption('A');
 await expect(page.getByTestId('semester-gpa')).toHaveText('4.00');
 await expect(page.getByRole('status').filter({hasText:'Saved'})).toBeVisible();
 await page.getByLabel('IS1102 grade',{exact:true}).selectOption('E');
 await expect(page.getByTestId('semester-gpa')).toHaveText('2.00');
 await page.getByRole('button',{name:'Undo',exact:true}).click();
 await expect(page.getByTestId('semester-gpa')).toHaveText('4.00');
 await page.reload(); await expect(page.getByLabel('IS1101 grade',{exact:true})).toHaveValue('A');
 await page.getByRole('navigation').getByRole('link',{name:'Overview',exact:true}).click();
 await page.goBack(); await expect(page).toHaveURL(/results\/1/);
 expect((await new AxeBuilder({page}).analyze()).violations).toEqual([]);
});
test('sample is transient and matches original GPA',async({page})=>{
 await page.goto('/'); await page.getByRole('button',{name:'View sample',exact:true}).click();
 await expect(page.getByTestId('running-gpa')).toHaveText('3.48');
 expect(await page.evaluate(()=>localStorage.getItem('foc-overview-v1'))).toBeNull();
 await page.reload(); await expect(page.getByRole('button',{name:'Start my record',exact:true})).toBeVisible();
});
test('Rep verification isolates and locks the local roster',async({page})=>{
 await page.goto('/#/students'); await page.getByLabel('Rep password').fill('incorrect');
 await page.getByRole('button',{name:'Unlock workspace'}).click(); await expect(page.getByRole('alert')).toContainText('Incorrect password');
 await page.getByLabel('Rep password').fill('synthetic-test-only'); await page.getByRole('button',{name:'Unlock workspace'}).click();
 await page.getByRole('button',{name:'Add student',exact:true}).click();
 await page.getByLabel('Display name').fill('Private roster person'); await page.getByLabel('Index or alias').fill('REP-001');
 await page.getByRole('button',{name:'Add to roster'}).click(); await expect(page.getByText('Private roster person')).toBeVisible();
 expect(await page.evaluate(()=>localStorage.getItem('foc-overview-v1'))).toBeNull();
 expect(await page.evaluate(()=>localStorage.getItem('foc-rep-vault-v1'))).not.toContain('Private roster person');
 await page.getByRole('button',{name:'Lock workspace'}).click(); await expect(page.getByText('Private roster person')).toHaveCount(0);
 await page.goBack(); await expect(page.getByText('Private roster person')).toHaveCount(0);
});
