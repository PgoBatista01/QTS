const index = require("./index");
test("Aplicar Desconto" , () => {
     const result= index.aplicarDesconto(10,5);
     expect(result).toEqual(5);
})