//VALIDACIONES NEGATIVAS DEL CALENDARIO

describe("Validaciones negativas del calendario", () => {
  beforeEach(() => {
    cy.visit("https://ticketazo.com.ar/auth/registerUser");
  });

  // 1. No debe aceptar letras en el campo día
  it("No debe aceptar letras en el campo día", () => {
    cy.get('[data-type="day"]').type("aa");
    cy.get('[data-type="day"]').should("not.contain.text", "aa");
  });

  // 2. No debe permitir un día mayor a 31
  it("No debe aceptar día mayor a 31", () => {
    cy.get('[data-type="day"]').type("45");
    cy.get('[data-type="day"]').should("not.contain.text", "45");
  });

  // 3. No debe permitir un mes mayor a 12
  it("No debe aceptar mes mayor a 12", () => {
    cy.get('[data-type="month"]').type("13");
    cy.get('[data-type="month"]').should("not.contain.text", "13");
  });
});

// VALIDACIONES POSITIVAS DEL CALENDARIO

describe("Validaciones positivas del calendario", () => {
  beforeEach(() => {
    cy.visit("https://ticketazo.com.ar/auth/registerUser");
  });

  // 1. Debe aceptar un día válido (ej: 15)
  it("Debe aceptar un día válido", () => {
    cy.get('[data-type="day"]').click().type("{selectall}15");
    cy.get('[data-type="day"]').should("contain.text", "15");
  });

  // 2. Debe aceptar un mes válido (ej: 08 - Agosto)
  it("Debe aceptar un mes válido", () => {
    cy.get('[data-type="month"]').click().type("{selectall}08");
    cy.get('[data-type="month"]').should("contain.text", "08");
  });

  // 3. Debe aceptar un año válido (ej: 1995)
  it("Debe aceptar un año válido", () => {
    cy.get('[data-type="year"]').click().type("{selectall}1995");
    cy.get('[data-type="year"]').should("contain.text", "1995");
  });
});
