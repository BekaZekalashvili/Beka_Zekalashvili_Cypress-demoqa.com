describe('Practice Form -სრული ფორმის შევსება', () => {
    it('რეალური სარეგისტრაციო ფორმის ავტომატიზაცია — ყველა ველი.', () => {
    // გახსენი /automation-practice-form
   cy.visit('automation-practice-form')
    // შეავსე First Name და Last Name
    cy.get('#firstName').type('Beka')
   cy. get('#lastName').type('Zekalshvili')
    // შეავსე Email
    cy.get('#userEmail').type('beka.zekalshvili@example.com')  
    //აირჩიე Gender — Male (radio button) 
    cy.get('label[for="gender-radio-1"]').click()
    // შეავსე Mobile ნომერი (10 ციფრი)
   cy. get('#userNumber').type('5554443333')
    // დააჭირე Submit
    cy.contains('button', 'Submit').click() 
    // შეამოწმე modal გამოჩნდა: .should('be.visible')
    cy.get('.modal-content').should('be.visible')
    // შეამოწმე modal შეიცავს შენს სახელს
   cy. get('.modal-content').should('contain', 'Beka Zekalshvili')
   

}) 


})