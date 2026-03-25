import React from 'react';
import { Product } from '../services/api';

interface ProductListProps {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (id: number) => void;
}

const ProductList: React.FC<ProductListProps> = ({ products, onEdit, onDelete }) => {
  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">No hay productos registrados</p>
        <p className="text-gray-400 mt-2">Haz clic en "Nuevo Producto" para comenzar</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white rounded-lg overflow-hidden">
        <thead className="bg-gray-800 text-white">
           <tr>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">ID</th>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Imagen</th>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Producto</th>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Descripción</th>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Precio</th>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Acciones</th>
           </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {products.map((product) => (
            <tr key={product.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{product.id}</td>
              <td className="px-6 py-4 whitespace-nowrap">
                <img 
                  src={product.images?.[0] || 'https://via.placeholder.com/50'} 
                  alt={product.title}
                  className="w-12 h-12 object-cover rounded"
                />
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm font-medium text-gray-900">{product.title}</div>
              </td>
              <td className="px-6 py-4">
                <div className="text-sm text-gray-500 max-w-md truncate">{product.description}</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm text-gray-900 font-semibold">${product.price.toFixed(2)}</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm">
                <button
                  onClick={() => onEdit(product)}
                  className="text-blue-600 hover:text-blue-900 mr-3 transition-colors"
                >
                  ✏️ Editar
                </button>
                <button
                  onClick={() => onDelete(product.id)}
                  className="text-red-600 hover:text-red-900 transition-colors"
                >
                  🗑️ Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductList;