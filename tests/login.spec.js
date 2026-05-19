import { test, expect } from "@playwright/test";

test("sidebar navigation automated test", async ({ page }) => {
  await page.goto("http://localhost:3000");

  await page.getByPlaceholder("Username").fill("pass1");
  await page.getByPlaceholder("Password").fill("user1");

  await page.getByRole("button", { name: "Login" }).click();

  await expect(page).toHaveURL(/dashboard/, { timeout: 5000 });

  // open sidebar
  await page.getByRole("button").first().click();

  await page.getByText("Services").click();
  await expect(page).toHaveURL(/our-services/);

  await page.getByText("Bookings").click();
  await expect(page).toHaveURL(/bookings/);

  await page.getByText("BookStore").click();
  await expect(page).toHaveURL(/book-store/);

  await page.getByText("Profile").click();
  await expect(page).toHaveURL(/profile/);

  await page.getByText("About Us").click();
  await expect(page).toHaveURL(/aboutus/);

  await page.getByText("Settings").click();
  await expect(page).toHaveURL(/settings/);
});