describe('Dashboard E2E Tests', () => {
  beforeEach(() => {
    cy.visit('/login');
  });

  it('should display login page', () => {
    cy.contains('Sign In').should('be.visible');
    cy.get('input[type="email"]').should('be.visible');
    cy.get('input[type="password"]').should('be.visible');
  });

  it('should login successfully with valid credentials', () => {
    cy.get('input[type="email"]').type('test@example.com');
    cy.get('input[type="password"]').type('password123');
    cy.get('button[type="submit"]').click();
    
    cy.url().should('include', '/dashboard');
    cy.contains('Dashboard').should('be.visible');
  });

  it('should show error message with invalid credentials', () => {
    cy.get('input[type="email"]').type('invalid@example.com');
    cy.get('input[type="password"]').type('wrongpassword');
    cy.get('button[type="submit"]').click();
    
    cy.contains('Login failed').should('be.visible');
  });

  it('should navigate to analytics page', () => {
    cy.login('test@example.com', 'password123');
    cy.contains('Analytics').click();
    cy.url().should('include', '/analytics');
  });

  it('should navigate to settings page', () => {
    cy.login('test@example.com', 'password123');
    cy.contains('Settings').click();
    cy.url().should('include', '/settings');
  });

  it('should display notifications', () => {
    cy.login('test@example.com', 'password123');
    cy.get('[aria-label="notifications"]').click();
    cy.contains('Notifications').should('be.visible');
  });

  it('should logout successfully', () => {
    cy.login('test@example.com', 'password123');
    cy.contains('Sign Out').click();
    cy.url().should('include', '/login');
  });
});
