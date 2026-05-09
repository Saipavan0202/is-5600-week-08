// tests/orders.test.js

const { create, get, list, edit } = require('../orders');

const orderData = require('../data/order1.json');
const productTestHelper = require('./test-utils/productTestHelper');





describe('Orders Module', () => {

  let createdProduct;
  let createdOrder;



  beforeAll(async () => {

    // Create a product and capture it
    await productTestHelper.setupTestData();
    await productTestHelper.createTestOrders(5);
    });

  afterAll(async () => {
    await productTestHelper.cleanupTestData();
  });





  describe('list', () => {

    it('should list orders', async () => {

      const orders = await list();

      expect(orders.length).toBeGreaterThan(0);

    });

  });

  describe('create', () => {
    it('should create an order', async () => {

      createdOrder = await create(orderData);

      expect(createdOrder).toBeDefined();

      expect(createdOrder.buyerEmail).toBe(orderData.buyerEmail);

    });

  });

  describe('get', () => {
    it('should get an order', async () => {

      const order = await get(createdOrder._id);

      expect(order).toBeDefined();

      expect(order._id).toBe(orderData._id);

    });

  });

  describe('edit', () => {
    it('should edit an order', async () => {
      const change = {status: 'COMPLETED'};
      const editedOrder = await edit(createdOrder._id, change);

      expect(editedOrder).toBeDefined();

      expect(editedOrder.status).toBe(change.status);

    })
  })

});