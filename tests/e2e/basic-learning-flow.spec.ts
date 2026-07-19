import { test, expect } from "@playwright/test";

async function continueFromRewardIfVisible(page: import("@playwright/test").Page) {
  const continueButton = page.getByRole("button", { name: "继续学习" });
  if (await continueButton.isVisible()) {
    await continueButton.click();
  }
}

test("basic learning flow from home to completion", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { name: "英语单词跟读" })).toBeVisible();
  await expect(page.getByText("水果")).toBeVisible();
  await expect(page.getByText("动物")).toBeVisible();
  await expect(page.getByText("交通工具")).toBeVisible();

  await page.getByRole("link", { name: /开始跟读/ }).first().click();
  await expect(page).toHaveURL(/\/learn\/fruits$/);
  await expect(page.getByText("apple")).toBeVisible();
  await expect(page.getByText("苹果")).toBeVisible();

  const recordButton = page.getByRole("button", { name: "开始录音" });
  await expect(recordButton).toBeEnabled();

  await page.getByRole("link", { name: "下一个" }).click();
  await continueFromRewardIfVisible(page);
  await expect(page.getByText("banana")).toBeVisible();

  for (let i = 0; i < 6; i += 1) {
    await page.getByRole("link", { name: "下一个" }).click();
    await continueFromRewardIfVisible(page);
  }

  await page.getByRole("link", { name: "完成" }).click();
  await continueFromRewardIfVisible(page);
  await expect(page.getByText(/完成水果分类/)).toBeVisible();
  await expect(page.getByText("本次获得图卡")).toBeVisible();

  await page.getByRole("link", { name: "再选一个分类" }).click();
  await expect(page).toHaveURL("/");
});
