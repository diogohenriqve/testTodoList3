describe('Exercicio 3 to-do-list gerado pela IA', () => {
    
before(() => {
    cy.visit('https://todomvc.com/examples/react/dist/#/')
});

it('Exercicio 3', () => {
    cy.get('#todo-input').click()
    cy.get('#todo-input').type('Comprar leite {enter}')
    cy.get('ul li .view').dblclick()
    cy.get('li [data-testid="text-input"]').clear()
    cy.get('li [data-testid="text-input"]').type('Comprar leite desnatado {enter}')

    //Validação 
    cy.get('li [data-testid="todo-item-label"]').should('have.text','Comprar leite desnatado')

    cy.get('#todo-input').click()
    cy.get('#todo-input').type('Comprar pão {enter}')
    cy.get(':nth-child(2) > .view > [data-testid="todo-item-label"]').dblclick()
    cy.get('.view > .input-container > [data-testid="text-input"]').type('{enter}')

    cy.contains('Comprar pão').should('exist')
});

});