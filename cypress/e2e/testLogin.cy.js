describe("Login adaptativo según ancho de pantalla", () => {
  it("Hace clic en Login adaptándose al tamaño", () => {
    cy.visit("https://ticketazo.com.ar");

    cy.window().then((win) => {
      const width = win.innerWidth;

      // Ajustar viewport según tamaño
      if (width <= 768) cy.viewport("iphone-7");
      else if (width <= 1024) cy.viewport("ipad-2");
      else cy.viewport(1280, 800); // escritorio
    });

    cy.contains("button", "Login").click({ force: true });
    cy.url().should("include", "/auth/login");
  });
});
