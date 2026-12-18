import { describe, expect, it } from "vitest";
import { ANOTAAI_LINK, BUSINESS_HOURS, getSecondaryWhatsAppLink, getWhatsAppLink, LOYALTY_COUPONS_REQUIRED, PIZZA_SIZES, PHONE_DISPLAY, SECONDARY_PHONE_DISPLAY } from "./constants";

describe("weekly business schedule", () => {
  it("is closed on Mondays", () => {
    expect(BUSINESS_HOURS.closedDay).toBe(1);
    expect(BUSINESS_HOURS.openDays).not.toContain(1);
  });

  it("is open on Tuesdays instead of closing", () => {
    expect(BUSINESS_HOURS.openDays).toContain(2);
    expect(BUSINESS_HOURS.closedDay).not.toBe(2);
  });
});

describe("approved pizza sizes and prices", () => {
  it("offers Pequena with 4 slices, 1 flavor, starting at 28 reais", () => {
    expect(PIZZA_SIZES[0]).toEqual({ name: "Pizza Pequena", slices: 4, flavors: 1, price: 28, startingFrom: true });
  });
  it("offers Média with 6 slices, 2 flavors, starting at 38 reais", () => {
    expect(PIZZA_SIZES[1]).toEqual({ name: "Pizza Média", slices: 6, flavors: 2, price: 38, startingFrom: true });
  });
  it("offers Grande with 8 slices, 2 flavors, starting at 53 reais", () => {
    expect(PIZZA_SIZES[2]).toEqual({ name: "Pizza Grande", slices: 8, flavors: 2, price: 53, startingFrom: true });
  });
  it("offers Grande 4 Estações with 8 slices and 4 flavors for 80 reais", () => {
    expect(PIZZA_SIZES[3]).toEqual({ name: "Pizza Grande 4 Estações", slices: 8, flavors: 4, price: 80, startingFrom: false });
  });
});

describe("contact and ordering rules", () => {
  it("preserves the exact Anota AI order destination", () => {
    expect(ANOTAAI_LINK).toBe("https://pedido.anota.ai/loja/anotaai-calzoni-pizzaria?f=msa");
  });
  it("uses the main robot number for the floating WhatsApp button", () => {
    expect(new URL(getWhatsAppLink("floating_button")).pathname).toBe("/5593992079482");
    expect(PHONE_DISPLAY).toBe("(93) 99207-9482");
  });
  it("uses the other service number for the secondary contact", () => {
    expect(new URL(getSecondaryWhatsAppLink()).pathname).toBe("/5593992162374");
    expect(SECONDARY_PHONE_DISPLAY).toBe("(93) 99216-2374");
  });
  it("requires 10 large-pizza coupons for loyalty", () => {
    expect(LOYALTY_COUPONS_REQUIRED).toBe(10);
  });
  it("keeps opening hours at 19h through 23h", () => {
    expect(BUSINESS_HOURS.openingTime).toBe("19h");
    expect(BUSINESS_HOURS.closingTime).toBe("23h");
    expect([...BUSINESS_HOURS.openDays].sort()).toEqual([0, 2, 3, 4, 5, 6]);
  });
});