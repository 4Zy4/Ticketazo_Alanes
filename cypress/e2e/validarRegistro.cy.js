// TEST EMAIL CON FORMATO VÁLIDO

describe("El email debe permitir un formato válido", () => {
  it("Debe aceptar un email con formato correcto", () => {
    cy.visit("https://ticketazo.com.ar/auth/registerUser");
    cy.get('[data-cy="input-email"]').type("usuario@gmail.com");
    cy.get("body").click();
    cy.get('[data-cy="input-email"]').should("have.value", "usuario@gmail.com");
  });
});

// TEST TELEFONO CON MENOS DE 10 NÚMEROS

describe("El campo Teléfono no debe permitir menos de 10 números", () => {
  it("Debe marcar error si tiene pocos dígitos", () => {
    cy.visit("https://ticketazo.com.ar/auth/registerUser");
    cy.get('[data-cy="input-telefono"]').type("12345");
    cy.get("body").click();
    cy.contains("Utiliza un formato que coincida con el solicitado").should(
      "be.visible"
    );
  });
});

// TEST TELEFONO DEBE TENER HASTA 10 NUMEROS

describe("El campo Teléfono debe tener máximo 10 números", () => {
  it("Campo telefono debe aceptar exactamente 10 números no mas", () => {
    cy.visit("https://ticketazo.com.ar/auth/registerUser");
    cy.get('[data-cy="input-telefono"]').type("1159554321");
    cy.get("body").click();
    cy.get('[data-cy="input-telefono"]').should("have.value", "1159554321");
  });
});

// TEST NO SE PUEDE DEJAR EL CAMPO FECHA VACIO

describe("El campo fecha es obligatorio", () => {
  it("Debe mostrar error si no se selecciona ninguna fecha", () => {
    cy.visit("https://ticketazo.com.ar/auth/registerUser");
    cy.get('button[type="submit"]').click();
    cy.contains("Completa este campo").should("be.visible");
  });
});

//TEST DNI NO PERMITE CARACTERES SOLO NUEMROS

describe("El campo dni no debe permitir ingresar una cadena de carcateres", () => {
  it("Campo dni no debe permitir letras", () => {
    cy.visit("https://ticketazo.com.ar/auth/registerUser");
    cy.get('[data-cy="input-dni"]').type("asdf");
    cy.get("body").click();
  });
});

//TEST CONTRASENIA NO SEGURA, MENOS DE 8 CARACTERES
describe("Se testea la seguridad de la contrasenia", () => {
  it("La contrasenia deberia tener mas de 8 carcateres alfanumericos", () => {
    cy.visit("https://ticketazo.com.ar/auth/registerUser");
    cy.get('[data-cy="input-password"]').type("123");
    cy.get("body").click();
  });
});
