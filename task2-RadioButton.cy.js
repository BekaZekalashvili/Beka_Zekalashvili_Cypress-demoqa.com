describe("Radio Button — არჩევა და შემოწმება", () => {
  it("Radio button-ის არჩევა და შედეგის ვერიფიკაცია", () => {
    // გახსენი /radio-button გვერდი
    cy.visit('radio-button')
    // შეამოწმე 'Yes' label ჩანს ეკრანზე
    cy.contains('label', 'Yes').should('be.visible')
    // დააჭირე 'Yes' label-ს (.click())
    cy.contains('label', 'Yes').click()
    // შეამოწმე .text-success ელემენტი შეიცავს 'Yes'-ს
    cy.get('.text-success').should('contain', 'Yes')
    // იგივე გაიმეორე 'Impressive' radio-სთვის
    cy.contains('label', 'Impressive').should('be.visible')
    cy.contains('label', 'Impressive').click()
    cy.get('.text-success').should('contain', 'Impressive')
    // შეამოწმე 'No' ღილაკი disabled-ია (.should('be.disabled'))
    cy.get('#noRadio').should('be.disabled')
  });
});
