const { mockDb, mockProducts, mockModel } = require('./db.mock');
const { list, get, destroy} = require('../products');
const productTestHelper = require('./test-utils/productTestHelper');


jest.mock('../db', () => mockDb);

describe('Product Module', () => {

  beforeEach(() => {
    jest.clearAllMocks();
  })

  describe('list', () => {

    it('should list all products', async () => {

      const products = await list();

      expect(products.length).toBe(2);

      expect(products[0].description).toBe('Product 1');

      expect(products[1].description).toBe('Product 2');

    });

  });

  describe('get', () => {

    it('should get a product by id', async () => {

      mockModel.findById = jest.fn().mockResolvedValue({ description: 'Product 1' });

      const product = await get('1234');
      expect(product.description).toBe('Product1');
      expect(mockModel.findById).toHaveBeenCalledWith('1234');


    });

  });

  describe('destroy', () => {

    it('should delete a product', async () => {

      mockModel.deleteOne = jest.fn().mockResolvedValue({ deletedCount: 1 });

      const product = await destroy('1234');

      expect(deletionResult.deletedCount).toBe(1);

      expect(mockModel.deleteOne).toHaveBeenCalledWith({_id: '1234'});

    });

  });

});