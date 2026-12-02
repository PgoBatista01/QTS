const request = require("supertest");
const app = require("./index");

describe("Teste de integração da API", () => {
  it("deve retornar uma lista de usuários com status 200", async () => {
    const response = await request(app).get("/pedidos"); 

    expect(response.status).toBe(200);
     
  });
});