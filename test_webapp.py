from playwright.sync_api import sync_playwright

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        
        print("Navigating to http://localhost:3000...")
        page.goto('http://localhost:3000')
        page.wait_for_load_state('networkidle')
        
        # Take a screenshot of the default state
        print("Taking default screenshot...")
        page.screenshot(path='/Users/show/.gemini/antigravity/brain/4be65529-e466-43ac-b582-364812a3eca3/home_page_default.png', full_page=True)
        
        # Click Theme Toggle
        theme_btn = page.locator('button[aria-label="Toggle theme"]:visible')
        if theme_btn.count() > 0:
            print("Toggling theme...")
            theme_btn.first.click()
            page.wait_for_timeout(500) # wait for animation
            print("Taking dark mode screenshot...")
            page.screenshot(path='/Users/show/.gemini/antigravity/brain/4be65529-e466-43ac-b582-364812a3eca3/home_page_dark.png', full_page=True)
        
        # Click Locale Switcher
        locale_btn = page.locator('button:visible', has_text='EN')
        if locale_btn.count() > 0:
            print("Switching locale to English...")
            locale_btn.first.click()
            page.wait_for_load_state('networkidle')
            page.wait_for_timeout(500)
            print("Taking english locale screenshot...")
            page.screenshot(path='/Users/show/.gemini/antigravity/brain/4be65529-e466-43ac-b582-364812a3eca3/home_page_en.png', full_page=True)
            
        browser.close()
        print("Done!")

if __name__ == '__main__':
    run()
