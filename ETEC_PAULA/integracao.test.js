const request = require("supertest");
const app = require("./index");

describe("Teste de integração da API", () => {

    it("deve retornar uma lista de vídeos com status 200", async () => {
        const response = await request(app).get("/videos");

        expect(response.status).toBe(200);
    });

});