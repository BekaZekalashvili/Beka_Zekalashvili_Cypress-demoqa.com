describe('Web Tables-ჩანაწერის პოვნა', () => {
    it('Web ცრილში ძებნა და მონაცემების შემოწმება', () => {
   //გახსენი /webtables გვერდი 
        cy.visit('/webtables')
        // შეამოწმე რომ ცხრილი ჩანს (.should('be.visible')) 
        cy.get('.table').should('be.visible')   
        // Search ველში ჩაწერე 'Cierra' (.type(...))
        cy.get('#searchBox').type('Cierra')
        // შეამოწმე მხოლოდ 1 row არის ნაჩვენები
        cy.get('table tbody tr').should('have.length', 1)
        // შეამოწმე row შეიცავს 'cierra@example.com'-ს
        cy.get('table tbody tr').should('contain', 'cierra@example.com') 
        // გაასუფთავე Search და შეამოწმე ისევ 3 row ჩანს
        cy.wait(500);
        cy.get('#searchBox').clear()
        cy.get('table tbody tr').should('have.length', 3)
    })         
    
    
})
    
    