describe("Text Box — ველების შევსება", () => {
  it("შეავსე ყველა ველი და შეამოწმე რომ output გამოჩნდა", () => {
    // გახსენი /text-box გვერდი
    cy.visit("/text-box");
    // შეავსე Full Name ველი (' John Doe')
    cy.get("#userName").type("John Doe");
    // შეავსე Email ველი ('john@test.com')
    cy.get("#userEmail").type("john@test.com");
    // შეავსე Current Address ('Tbilisi, Georgia')
    cy.get("#currentAddress").type("Tbilisi, Georgia");
    // დააჭირე Submit ღილაკს
    cy.contains('Submit').click()
    // შეამოწმე #output ჩანს ეკრანზე (.should('be.visible'))
    cy.get("#output").should("be.visible");
    // შეამოწმე output შეიცავს 'John Doe'-ს (.should('contain', ...))
    cy.get("#output").should("contain", "John Doe");
  });
});
