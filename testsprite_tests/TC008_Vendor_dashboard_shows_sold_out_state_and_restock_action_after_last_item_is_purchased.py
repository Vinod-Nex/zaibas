import asyncio
import re
from playwright import async_api
from playwright.async_api import expect

async def run_test():
    pw = None
    browser = None
    context = None

    try:
        # Start a Playwright session in asynchronous mode
        pw = await async_api.async_playwright().start()

        # Launch a Chromium browser in headless mode with custom arguments
        browser = await pw.chromium.launch(
            headless=True,
            args=[
                "--window-size=1280,720",
                "--disable-dev-shm-usage",
                "--ipc=host",
                "--single-process"
            ],
        )

        # Create a new browser context (like an incognito window)
        context = await browser.new_context()
        # Wider default timeout to match the agent's DOM-stability budget;
        # auto-waiting Playwright APIs (expect, locator.wait_for) inherit this.
        context.set_default_timeout(15000)

        # Open a new page in the browser context
        page = await context.new_page()

        # Interact with the page elements to simulate user flow
        # -> navigate
        await page.goto("http://localhost:4323/")
        try:
            await page.wait_for_load_state("domcontentloaded", timeout=5000)
        except Exception:
            pass
        
        # -> Open the food offer at /food/p-03 and inspect its stock and reservation controls.
        await page.goto("http://localhost:4323/food/p-03")
        try:
            await page.wait_for_load_state("domcontentloaded", timeout=5000)
        except Exception:
            pass
        
        # -> Increase the selected quantity to the offer’s maximum of 2 units.
        # + button
        elem = page.get_by_role("button", name="+")
        await elem.click(timeout=10000)
        
        # -> Reserve the two selected portions and proceed to the checkout page.
        # ⚡️ Rezervuoti ir apmokėti button
        elem = page.get_by_role("button", name="⚡️ Rezervuoti ir apmokėti")
        await elem.click(timeout=10000)
        
        # -> Select the visible Swedbank banklink option on the checkout page.
        # SW Swedbank Banklink button
        elem = page.get_by_role("button", name="SW Swedbank Banklink")
        await elem.click(timeout=10000)
        
        # -> Submit the €7.68 checkout payment using the selected Swedbank option.
        # ⚡️ Apmokėti 7,68 € Apdorojama per banką... button
        elem = page.get_by_role("button", name="⚡️ Apmokėti 7,68 €")
        await elem.click(timeout=10000)
        
        # -> Open the sign-in options from the order confirmation page to continue toward the vendor dashboard.
        # 👤 Prisijungti button
        elem = page.get_by_role("button", name="👤 Prisijungti")
        await elem.click(timeout=10000)
        
        # -> Select the “Esu Partneris” role on the sign-in page.
        # 🏪 Esu Partneris button
        elem = page.get_by_role("button", name="🏪 Esu Partneris")
        await elem.click(timeout=10000)
        
        # -> Use the visible “Kepyklėlė (Partneris)” demo sign-in option to populate the vendor account credentials.
        # 🏪 Kepyklėlė (Partneris) button
        elem = page.get_by_role("button", name="🏪 Kepyklėlė (Partneris)")
        await elem.click(timeout=10000)
        
        # -> Submit the vendor sign-in form and inspect the vendor dashboard for the sold-out offer and notification controls.
        # Prisijungti ⚡️ Jungiamasi... button
        elem = page.get_by_role("button", name="Prisijungti ⚡️")
        await elem.click(timeout=10000)
        
        # -> Open the vendor notification bell dropdown and verify the unread sold-out notification.
        # Pranešimai (Notifications) button
        elem = page.get_by_role("button", name="Pranešimai (Notifications)")
        await elem.click(timeout=10000)
        
        # --> Assertions to verify final state
        
        # --> The eclairs listing is marked “Sold out” on the vendor dashboard.
        # Assert-outcome: not verified — the export-time check could not be evaluated
        # Assert: The eclairs listing is marked Sold out.
        await expect(page.locator("xpath=/html/body/main/div/div[3]/div[2]/div[1]/table/tbody/tr[3]/td[4]").nth(0)).to_have_text("Sold out", timeout=15000), "The eclairs listing is marked Sold out."
        
        # --> The sold-out eclairs listing has a restock action.
        await page.get_by_role("button", name="Restock (+5)").nth(0).scroll_into_view_if_needed()
        # Assert-outcome: not verified — the export-time check could not be evaluated
        # Assert: A restock action is available for the eclairs listing.
        await expect(page.get_by_role("button", name="Restock (+5)").nth(0)).to_be_visible(timeout=15000), "A restock action is available for the eclairs listing."
        
        # --> The notifications dropdown shows an unread sold-out alert for the eclairs.
        # Assert-outcome: not verified — the export-time check could not be evaluated
        # Assert: The notifications dropdown shows the eclairs sold-out alert.
        await expect(page.locator("#vendor-notif-wrapper").nth(0)).to_contain_text("Your product Pranc\u016bzi\u0161ki migdoliniai pyrag\u0117liai (Eclairs 3 vnt.) is sold out", timeout=15000), "The notifications dropdown shows the eclairs sold-out alert."
        # Assert-outcome: not verified — the export-time check could not be evaluated
        # Assert: The sold-out alert is marked as new.
        await expect(page.locator("#vendor-notif-wrapper").nth(0)).to_contain_text("Naujas", timeout=15000), "The sold-out alert is marked as new."
        await asyncio.sleep(5)

    finally:
        if context:
            await context.close()
        if browser:
            await browser.close()
        if pw:
            await pw.stop()

asyncio.run(run_test())
    