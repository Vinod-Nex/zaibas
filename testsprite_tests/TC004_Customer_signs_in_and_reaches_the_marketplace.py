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
        
        # -> Open the “Prisijungti” sign-in dialog and inspect its customer sign-in options.
        # 👤 Prisijungti button
        elem = page.get_by_role("button", name="👤 Prisijungti")
        await elem.click(timeout=10000)
        
        # -> Use the “Jonas (Pirkėjas)” demo option to populate the customer sign-in form.
        # 🛍️ Jonas (Pirkėjas) button
        elem = page.get_by_role("button", name="🛍️ Jonas (Pirkėjas)")
        await elem.click(timeout=10000)
        
        # -> Submit the populated customer sign-in form and verify that the food marketplace opens.
        # Prisijungti ⚡️ Jungiamasi... button
        elem = page.get_by_role("button", name="Prisijungti ⚡️")
        await elem.click(timeout=10000)
        
        # --> Assertions to verify final state
        
        # --> After customer sign-in, the user lands on the food marketplace.
        # Assert-outcome: not verified — the export-time check could not be evaluated
        # Assert: The customer is redirected to the food marketplace.
        await expect(page).to_have_url(re.compile("/food"), timeout=15000), "The customer is redirected to the food marketplace."
        await asyncio.sleep(5)

    finally:
        if context:
            await context.close()
        if browser:
            await browser.close()
        if pw:
            await pw.stop()

asyncio.run(run_test())
    