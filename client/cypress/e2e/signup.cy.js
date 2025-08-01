describe('Sign Up Flow', () => {
  it('should allow a user to visit the signup page and fill out the form', () => {
    cy.visit('http://localhost:3000/signup-form');

    cy.get('input[name="name"]').type('testuser');             // name, not username
    cy.get('input[name="email"]').type('testuser@example.com');
    cy.get('input[name="password"]').type('Password123!');

    cy.get('button[type="submit"]').click();

    cy.contains('Signup successful! You can now log in.').should('exist');
  });
});
