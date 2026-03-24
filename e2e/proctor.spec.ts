import { test, expect } from "@playwright/test";
/*
test("Validate like count increase", async ({ page }) => {
  await page.goto("https://www.practo.com/healthfeed/know-your-back-pain-know-your-back-muscles-31949/post");

  const container = page.locator("//div[contains(@class,'like-counter')]").first();

  const likeCount = container.locator("//div[contains(@class,'like-count')]");
  const likeButton = container.locator("//div[contains(@class,'like-button')]/i");

  await page.waitForTimeout(1000);

  const before = Number(await likeCount.innerText());
  console.log("Before:", before);
  await page.waitForTimeout(1000);

  await likeButton.click();
  await page.waitForTimeout(1000);

  const after = Number(await likeCount.innerText());
  console.log("After:", after);
  await page.waitForTimeout(1000);

  expect(after).toBe(before + 1);
 
   
    

  
});

test("searchbar  working", async ({ page }) => {
  await page.goto("https://www.practo.com/healthfeed/know-your-back-pain-know-your-back-muscles-31949/post"); 
  await page.waitForTimeout(1000);

    await page.locator("#searchBar").fill("diet");
  await page.waitForTimeout(1000);

    await page.locator("//span[contains(@class,'icon-ic_search_system')]").click();
    await expect.soft(page.url()).toBe("https://www.practo.com/healthfeed/diet/search");
});



test("searchbar  working", async ({ page }) => {
  await page.goto("https://www.practo.com/healthfeed/know-your-back-pain-know-your-back-muscles-31949/post"); 
  await page.waitForTimeout(1000);
  
  await page.locator("#searchBar").fill("diet");
  await page.waitForTimeout(1000);
  
  await page.locator("//span[@class='fit-feed-icon icon-ic_search_system']").click();
  await expect.soft(page.url()).toBe("https://www.practo.com/healthfeed/diet/search");
});


test("testing the shoulder problem from a card", async ({ page }) => {
  await page.goto("https://www.practo.com/healthfeed?utm_source=practo_home"); 
  await page.waitForTimeout(1000);
  
  await page.locator("//a[contains(text(),'Shoulder problem')]").click();
  await page.waitForTimeout(1000);
  
  await expect.soft(page.url()).toBe("https://www.practo.com/healthfeed/shoulder-problem/tag");
});
*/

test("checking dropdown working for providers", async ({ page }) => {
  await page.goto("https://www.practo.com/healthfeed"); 
  await page.waitForTimeout(1000);
  
  await page.locator("//div[contains(@class,'providers-marketing')]//span[contains(@class,'icon-ic_down_cheveron')]").click();
  await page.waitForTimeout(1000);
   await expect (page.locator("//div[@class='u-d nav-dropdown text-left active-state']")).toBeVisible();
   await page.locator("//a[contains(text(),'Practo Prime')]").click();


  
  await expect.soft(page.url()).toBe("https://www.practo.com/providers/prime");
});
