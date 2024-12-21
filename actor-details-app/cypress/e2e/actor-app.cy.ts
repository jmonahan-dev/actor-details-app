describe('Actor Details App', () => {
    beforeEach(() => {
      cy.visit('/')
    })
  
    // Test home page
    it('should load home page', () => {
      cy.get('ion-title').should('contain', 'Actors Directory')
      cy.get('ion-searchbar').should('exist')
      cy.get('ion-button').contains('SEARCH MORE ACTORS').should('exist')
    })
  
    // Test theme toggle
    it('should toggle dark mode', () => {
      cy.get('ion-button').find('ion-icon[name="moon"]').parent()
        .click()
      cy.get('body').should('have.class', 'dark')
    })
  
    // Test actor search
    it('should search for actors', () => {
      cy.get('ion-searchbar').type('Robert')
      cy.get('ion-list ion-item').should('have.length.greaterThan', 0)
    })
  
    // Test navigation to TMDB search
    it('should navigate to TMDB search page', () => {
      cy.get('ion-button').contains('SEARCH MORE ACTORS').click()
      cy.url().should('include', '/actor-search')
    })
  })