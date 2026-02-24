let chai = require('chai');
let chaiHttp = require('chai-http');
const expect = require('chai').expect;
const app = require('../../app');

chai.use(chaiHttp);

describe('Should get login token: ', () => {
    it('shouldnt insert a post', (done) => {
        chai.request(app)
            .post('/post/create')
            .send({
                postTitle: "Titulo test null",
                freelancerId: null,
                postDescription: "Description",
                postPrice: 10000,
                postCategory: 1,
                thumbnailUrl: "google.com",
                adPriority: 10
              })
            .end(function (err, res) {
                console.log(res.body)
                expect(res).to.have.status(500);
                done();
            });
    });
});