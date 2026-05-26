import express from 'express';
import { getProducts, getFeaturedProducts, getProductBySlug } from '../controllers/productController.js';

const router = express.Router();

router.get('/featured', getFeaturedProducts);
router.get('/', getProducts);
router.get('/:slug', getProductBySlug);

export default router;
