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
        
        # -> Open the first visible marketplace product and verify that its product detail page is displayed.
        # -70%
        elem = page.locator("#card-p-01 div").filter(has_text=re.compile(r"^-70%$"))
        await elem.click(timeout=10000)
        
        # -> Use the first offer’s “⚡️ Rezervuoti” control and check whether it opens a product detail page.
        # ⚡️ Rezervuoti button
        elem = page.locator("#card-p-01").get_by_role("button", name="⚡️ Rezervuoti")
        await elem.click(timeout=10000)
        
        # -> Open the first offer by selecting its product card and check whether the product detail page appears.
        # -70%
        elem = page.locator("#card-p-01 div").filter(has_text=re.compile(r"^-70%$"))
        await elem.click(timeout=10000)
        
        # -> Open the visible “Prisijungti” customer sign-in interface and inspect its available options.
        # 👤 Prisijungti button
        elem = page.get_by_role("button", name="👤 Prisijungti")
        await elem.click(timeout=10000)
        
        # -> Open the visible “Pasiūlymai” marketplace page and check its product offers for a working detail-page control.
        # 🛍️ Pasiūlymai link
        elem = page.get_by_role("link", name="🛍️ Pasiūlymai")
        await elem.click(timeout=10000)
        
        # -> Open the first listed offer, “Sviestinių kru kruasanų ir cinamoninių bandelių krepšelis,” and verify that its product detail page appears.
        # -70% Liko 4 vnt. 📍 0.6 km Senamiesčio Kepyklėlė... link
        elem = page.get_by_role("link", name="Sviestinių kruasanų ir")
        await elem.click(timeout=10000)
        
        # --> Assertions to verify final state
        
        # --> The Sviestinių kruasanų and cinamoninių bandelių product detail page is displayed.
        # Assert-outcome: not verified — the export-time check could not be evaluated
        # Assert: The product detail page URL is displayed.
        await expect(page).to_have_url(re.compile("/food/p\\-01"), timeout=15000), "The product detail page URL is displayed."
        await asyncio.sleep(5)

    finally:
        if context:
            await context.close()
        if browser:
            await browser.close()
        if pw:
            await pw.stop()

asyncio.run(run_test())
    