import { expect, Locator, Page } from '@playwright/test';

type TextMatcher = string | RegExp | (string | RegExp)[];

export class Assertions {
  // ===== TEXT =====
  static async toHaveText(
    locator: Locator,
    text: TextMatcher,
    message?: string,
  ) {
    await expect(locator, message).toHaveText(text);
  }
  static async toContainText(
    locator: Locator,
    text: TextMatcher,
    message?: string,
  ) {
    await expect(locator, message).toContainText(text);
  }
  static async toHaveValue(
    locator: Locator,
    value: string | RegExp,
    message?: string,
  ) {
    await expect(locator, message).toHaveValue(value);
  }
  static async toBeEmpty(locator: Locator, message?: string) {
    await expect(locator, message).toBeEmpty();
  }

  // ===== VISIBILITY / STATE =====
  static async toBeVisible(locator: Locator, message?: string) {
    await expect(locator, message).toBeVisible();
  }
  static async toBeHidden(locator: Locator, message?: string) {
    await expect(locator, message).toBeHidden();
  }
  static async toBeEnabled(locator: Locator, message?: string) {
    await expect(locator, message).toBeEnabled();
  }
  static async toBeDisabled(locator: Locator, message?: string) {
    await expect(locator, message).toBeDisabled();
  }
  static async toBeEditable(locator: Locator, message?: string) {
    await expect(locator, message).toBeEditable();
  }
  static async toBeChecked(locator: Locator, message?: string) {
    await expect(locator, message).toBeChecked();
  }
  static async toBeFocused(locator: Locator, message?: string) {
    await expect(locator, message).toBeFocused();
  }

  // ===== COUNT / ATTRIBUTES / STYLE =====
  static async toHaveCount(locator: Locator, count: number, message?: string) {
    await expect(locator, message).toHaveCount(count);
  }
  static async toHaveAttribute(
    locator: Locator,
    name: string,
    value: string | RegExp,
    message?: string,
  ) {
    await expect(locator, message).toHaveAttribute(name, value);
  }
  static async toHaveClass(
    locator: Locator,
    className: TextMatcher,
    message?: string,
  ) {
    await expect(locator, message).toHaveClass(className);
  }
  static async toHaveCSS(
    locator: Locator,
    property: string,
    value: string | RegExp,
    message?: string,
  ) {
    await expect(locator, message).toHaveCSS(property, value);
  }

  // ===== PAGE LEVEL =====
  static async toHaveURL(page: Page, url: string | RegExp, message?: string) {
    await expect(page, message).toHaveURL(url);
  }
  static async toHaveTitle(
    page: Page,
    title: string | RegExp,
    message?: string,
  ) {
    await expect(page, message).toHaveTitle(title);
  }

  // ===== GENERIC VALUES (synchronous: no await needed) =====
  static toEqual<T>(actual: T, expected: T, message?: string) {
    expect(actual, message).toEqual(expected);
  }
  static toContain(
    actual: string | unknown[],
    expected: unknown,
    message?: string,
  ) {
    expect(actual, message).toContain(expected);
  }
  static toBeGreaterThan(actual: number, expected: number, message?: string) {
    expect(actual, message).toBeGreaterThan(expected);
  }
  static toBeTruthy(actual: unknown, message?: string) {
    expect(actual, message).toBeTruthy();
  }

  /** Polls an async value until it equals the expected one (e.g. total updated after an AJAX call). */
  static async toEventuallyEqual<T>(
    getValue: () => Promise<T> | T,
    expected: T,
    options: { timeout?: number; message?: string } = {},
  ) {
    await expect.poll(getValue, options).toBe(expected);
  }

  // ===== NEGATIONS =====
  static readonly not = {
    toBeVisible: async (locator: Locator, message?: string) => {
      await expect(locator, message).not.toBeVisible();
    },
    toHaveText: async (
      locator: Locator,
      text: string | RegExp,
      message?: string,
    ) => {
      await expect(locator, message).not.toHaveText(text);
    },
    toHaveCount: async (locator: Locator, count: number, message?: string) => {
      await expect(locator, message).not.toHaveCount(count);
    },
    toBeChecked: async (locator: Locator, message?: string) => {
      await expect(locator, message).not.toBeChecked();
    },
  };

  // ===== SOFT (test fails at the end, but keeps running) =====
  static readonly soft = {
    toHaveText: (locator: Locator, text: string | RegExp, message?: string) =>
      expect.soft(locator, message).toHaveText(text),
    toBeVisible: (locator: Locator, message?: string) =>
      expect.soft(locator, message).toBeVisible(),
  };
}
