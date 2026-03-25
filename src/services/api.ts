import axios from 'axios';

// URL de la API de Platzi
const API_URL = 'https://api.escuelajs.co/api/v1/products';

// Definimos la interfaz para un Producto
export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  categoryId: number;
  category?: {
    id: number;
    name: string;
  };
  images: string[];
}

// Definimos la interfaz para crear/actualizar un producto
export interface ProductInput {
  title: string;
  price: number;
  description: string;
  categoryId: number;
  images: string[];
}

// Creamos una instancia de axios
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Servicios para productos
export const productService = {
  getAll: async (): Promise<Product[]> => {
    try {
      const response = await api.get<Product[]>('/');
      return response.data;
    } catch (error) {
      console.error('Error al obtener productos:', error);
      throw new Error('Error al cargar los productos');
    }
  },

  create: async (product: ProductInput): Promise<Product> => {
    try {
      const response = await api.post<Product>('/', product);
      return response.data;
    } catch (error) {
      console.error('Error al crear producto:', error);
      throw new Error('Error al crear el producto');
    }
  },

  update: async (id: number, product: Partial<ProductInput>): Promise<Product> => {
    try {
      const response = await api.put<Product>(`/${id}`, product);
      return response.data;
    } catch (error) {
      console.error('Error al actualizar producto:', error);
      throw new Error('Error al actualizar el producto');
    }
  },

  delete: async (id: number): Promise<boolean> => {
    try {
      await api.delete(`/${id}`);
      return true;
    } catch (error) {
      console.error('Error al eliminar producto:', error);
      throw new Error('Error al eliminar el producto');
    }
  },
};