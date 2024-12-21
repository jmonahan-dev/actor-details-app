describe('Actor Details App', () => {
    beforeEach(() => {
      cy.visit('/')
    })
  
    //Test 1: Verify the home page loads correctly
    it('should load home page', () => {
    //Check that the title contains "Actors Directory"
      cy.get('ion-title').should('contain', 'Actors Directory')
    //Verify the search bar exists
      cy.get('ion-searchbar').should('exist')
      //Ensure the "SEARCH MORE ACTORS" button is present
      cy.get('ion-button').contains('SEARCH MORE ACTORS').should('exist')
    })
  
    //Test 2: Verify the dark mode toggle functionality
    it('should toggle dark mode', () => {
    //Find the dark mode toggle button and click it
      cy.get('ion-button').find('ion-icon[name="moon"]').parent()
        .click()
    //Check that the "dark" class is added to the body element
      cy.get('body').should('have.class', 'dark')
    })
  
   //Test 3: Verify actor search functionality
    it('should search for actors', () => {
        //Type "Robert" into the search bar
      cy.get('ion-searchbar').type('Robert')
       //Verify that the search results are displayed and contain at least one item
      cy.get('ion-list ion-item').should('have.length.greaterThan', 0)
    })
  
    //Test 4: Verify navigation to the TMDB search page
    it('should navigate to TMDB search page', () => {
          //Click on the "SEARCH MORE ACTORS" button
      cy.get('ion-button').contains('SEARCH MORE ACTORS').click()
      //Ensure the URL includes "/actor-search"
      cy.url().should('include', '/actor-search')
    })
  })