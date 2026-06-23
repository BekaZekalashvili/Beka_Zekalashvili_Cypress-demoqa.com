describe("Buttons — სამი სახის click", () => {
  it("demoqa-ს Buttons გვერდზე სამი სახის დაჭერის ტესტი", () => {
    // გახსენი /buttons  გვერდი
    cy.visit('/buttons')
    // შეამოწმე #doubleClickMessage ჩანს
    cy.contains('Double Click Me').dblclick().should('be.visible')
    // შეამოწმე #rightClickMessage ჩანს
    cy.contains('Right Click Me').rightclick().should('be.visible')
    // შეამოწმე #dynamicClickMessage ჩანს
    cy.contains('button', /^Click Me$/).click().should('be.visible')
  });
});
