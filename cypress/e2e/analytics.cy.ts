describe('Analytics E2E Tests', () => {
  beforeEach(() => {
    cy.login('test@example.com', 'password123');
    cy.visit('/analytics');
  });

  it('should display analytics page', () => {
    cy.contains('Analytics').should('be.visible');
  });

  it('should display charts', () => {
    cy.get('.recharts-wrapper').should('have.length.at.least', 1);
  });

  it('should filter data by date range', () => {
    cy.get('input[placeholder="Start date"]').type('2024-01-01');
    cy.get('input[placeholder="End date"]').type('2024-12-31');
    cy.get('button').contains('Apply').click();
    
    cy.get('.recharts-wrapper').should('be.visible');
  });

  it('should export data to CSV', () => {
    cy.get('button').contains('Export').click();
    cy.get('button').contains('CSV').click();
    
    cy.verifyDownload('export.csv');
  });
});
