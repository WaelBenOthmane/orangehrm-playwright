import { Page, Locator, test } from '@playwright/test';

/**
 * @author Wael Ben Othmane
 */

export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  // ================= NAVIGATION =================

  protected async goto(url: string) {
    await test.step(`Navigate to ${url}`, async () => {
      await this.page.goto(url);
    });
  }

  protected async reload() {
    await test.step('Reload page', async () => {
      await this.page.reload();
    });
  }

  protected async waitForLoadState(
    state: 'load' | 'domcontentloaded' = 'load',
  ) {
    await this.page.waitForLoadState(state);
  }

  protected getPageTitle(): Promise<string> {
    return this.page.title();
  }

  protected getCurrentUrl(): string {
    return this.page.url();
  }

  // ================= ACTIONS SOURIS =================

  protected async click(
    locator: Locator,
    options?: Parameters<Locator['click']>[0],
  ) {
    await test.step(`Click on ${locator}`, async () => {
      await locator.click(options);
    });
  }

  protected async doubleClick(locator: Locator) {
    await test.step(`Double click on ${locator}`, async () => {
      await locator.dblclick();
    });
  }

  protected async hover(locator: Locator) {
    await test.step(`Hover over ${locator}`, async () => {
      await locator.hover();
    });
  }

  protected async dragAndDrop(source: Locator, target: Locator) {
    await test.step(`Drag element to target`, async () => {
      await source.dragTo(target);
    });
  }

  // ================= CLAVIER / SAISIE =================

  protected async fill(
    locator: Locator,
    value: string,
    options: { sensitive?: boolean } = {},
  ) {
    const shown = options.sensitive ? '****' : value;
    await test.step(`Fill "${shown}"`, async () => {
      await locator.fill(value);
    });
  }

  /**
   * Simulates real keyboard typing character by character (useful for
   * trigger onKeyUp/onInput events that a simple `.fill()` ignores,
   * ex: search fields with autocompletion).
   */

  protected async type(
    locator: Locator,
    value: string,
    options: { sensitive?: boolean; delay?: number } = {},
  ) {
    const { sensitive = false, delay = 50 } = options;
    const shown = sensitive ? '****' : value;
    await test.step(`Type "${shown}"`, async () => {
      await locator.pressSequentially(value, { delay });
    });
  }

  protected async clear(locator: Locator) {
    await test.step('Clear field', async () => {
      await locator.fill('');
    });
  }

  protected async pressKey(locator: Locator, key: string) {
    await test.step(`Press key "${key}"`, async () => {
      await locator.press(key);
    });
  }

  // ================= CONTRÔLES DE FORMULAIRE =================

  protected async check(locator: Locator) {
    await test.step(`Check ${locator}`, async () => {
      await locator.check();
    });
  }

  protected async uncheck(locator: Locator) {
    await test.step(`Uncheck ${locator}`, async () => {
      await locator.uncheck();
    });
  }

  protected async selectOption(locator: Locator, value: string | string[]) {
    await test.step(`Select option "${value}"`, async () => {
      await locator.selectOption(value);
    });
  }

  protected async uploadFile(locator: Locator, filePath: string | string[]) {
    await test.step(`Upload file(s)`, async () => {
      await locator.setInputFiles(filePath);
    });
  }

  // ================= LECTURE (aucune assertion ici) =================

  protected async getText(locator: Locator): Promise<string> {
    return (await locator.textContent())?.trim() ?? '';
  }

  protected async getAllTexts(locator: Locator): Promise<string[]> {
    return (await locator.allTextContents()).map((t) => t.trim());
  }

  protected getAttribute(
    locator: Locator,
    name: string,
  ): Promise<string | null> {
    return locator.getAttribute(name);
  }

  protected getInputValue(locator: Locator): Promise<string> {
    return locator.inputValue();
  }

  protected getCount(locator: Locator): Promise<number> {
    return locator.count();
  }

  protected isVisible(locator: Locator): Promise<boolean> {
    return locator.isVisible();
  }

  protected isEnabled(locator: Locator): Promise<boolean> {
    return locator.isEnabled();
  }

  protected isChecked(locator: Locator): Promise<boolean> {
    return locator.isChecked();
  }

  // ================= ATTENTES EXPLICITES (cas rares) =================
  // À utiliser seulement quand l'auto-wait natif ne suffit pas
  // (ex: élément qui existe dans le DOM mais reste caché un moment).

  protected async waitForVisible(locator: Locator, timeout = 5000) {
    await locator.waitFor({ state: 'visible', timeout });
  }

  protected async waitForHidden(locator: Locator, timeout = 5000) {
    await locator.waitFor({ state: 'hidden', timeout });
  }

  protected async scrollIntoView(locator: Locator) {
    await locator.scrollIntoViewIfNeeded();
  }
}
