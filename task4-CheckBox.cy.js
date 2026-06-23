describe("Check Box — გახსნა და შემოწმება", () => {
  it("Checkbox tree-ში ნავიგაცია და კონკრეტული ელემენტის მონიშვნა", () => {
    // გახსენი /checkbox გვერდი
    cy.visit("/checkbox");
    // დააჭირე toggle ღილაკს Home-ის გასასნხსნელად (.click())
    cy.wait(1000);
    cy.get(".rc-tree-switcher").click();

    // გახსენი Documents → WorkSpace
    cy.get('[title="Documents"]').siblings(".rc-tree-switcher").click();
    cy.get('[title="WorkSpace"]').siblings(".rc-tree-switcher").click();

    // მონიშნე 'React' checkbox
    cy.get('[aria-label="Select React"]').click();

    // შეამოწმე .text-success შეიცავს 'react'-ს
    cy.get(".text-success").should("contain", "react");
  });
});
