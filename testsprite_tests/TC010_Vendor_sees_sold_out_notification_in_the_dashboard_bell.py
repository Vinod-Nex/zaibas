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
        
        # -> Open the visible “Partneriams” area to locate the vendor dashboard or sign-in flow.
        # 🏪 Partneriams link
        elem = page.get_by_role("link", name="🏪 Partneriams")
        await elem.click(timeout=10000)
        
        # -> Use the visible “Kepyklėlė (Partneris)” demo option to fill the vendor sign-in form.
        # 🏪 Kepyklėlė (Partneris) button
        elem = page.get_by_role("button", name="🏪 Kepyklėlė (Partneris)")
        await elem.click(timeout=10000)
        
        # -> Submit the populated vendor sign-in form to open the vendor dashboard.
        # Prisijungti ⚡️ Jungiamasi... button
        elem = page.get_by_role("button", name="Prisijungti ⚡️")
        await elem.click(timeout=10000)
        
        # -> Open the vendor dashboard’s notifications dropdown and check for an unread sold-out alert naming the affected product.
        # Pranešimai (Notifications) button
        elem = page.get_by_role("button", name="Pranešimai (Notifications)")
        await elem.click(timeout=10000)
        
        # -> Mark the croissant-and-cinnamon-roll basket as sold out and check whether the dashboard reflects zero stock.
        # Mark as sold out button
        elem = page.get_by_role("button", name="Mark as sold out").first
        await elem.click(timeout=10000)
        
        # -> Open the vendor notifications and verify that the unread sold-out alert names Sviestinių kruasanų ir cinamoninių bandelių krepšelis.
        # Pranešimai (Notifications) button
        elem = page.get_by_role("button", name="Pranešimai (Notifications)")
        await elem.click(timeout=10000)
        
        # --> Assertions to verify final state
        
        # --> The notifications dropdown shows an unread sold-out alert for Sviestinių kruasanų ir cinamoninių bandelių krepšelis.
        # Assert-outcome: not verified — the export-time check could not be evaluated
        # Assert: The notifications dropdown shows a sold-out alert for the affected product.
        await expect(page.locator("#vendor-notif-wrapper").nth(0)).to_contain_text("Your product Sviestini\u0173 kruasan\u0173 ir cinamonini\u0173 bandeli\u0173 krep\u0161elis is sold out", timeout=15000), "The notifications dropdown shows a sold-out alert for the affected product."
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
    