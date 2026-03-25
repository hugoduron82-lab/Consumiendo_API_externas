import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import ProductForm from './components/ProductForm';
import ProductList from './components/ProductList';
import { productService, Product, ProductInput } from './services/api';

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [showForm, setShowForm] = useState<boolean>(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async (): Promise<void> => {
    try {
      setLoading(true);
      const data = await productService.getAll();
      setProducts(data);
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Error al cargar los productos',
        confirmButtonColor: '#3b82f6',
      });
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateProduct = async (productData: ProductInput): Promise<void> => {
    try {
      const newProduct = await productService.create(productData);
      setProducts([newProduct, ...products]);
      
      Swal.fire({
        icon: 'success',
        title: '¡Producto creado!',
        text: 'El producto se ha creado exitosamente',
        confirmButtonColor: '#3b82f6',
        timer: 2000,
        showConfirmButton: true,
      });
      
      setShowForm(false);
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Error al crear el producto',
        confirmButtonColor: '#3b82f6',
      });
      console.error(error);
    }
  };

  const handleUpdateProduct = async (productData: ProductInput): Promise<void> => {
    if (!editingProduct) return;
    
    try {
      const updatedProduct = await productService.update(editingProduct.id, productData);
      setProducts(products.map(p => 
        p.id === editingProduct.id ? updatedProduct : p
      ));
      
      Swal.fire({
        icon: 'success',
        title: '¡Producto actualizado!',
        text: 'El producto se ha actualizado exitosamente',
        confirmButtonColor: '#3b82f6',
        timer: 2000,
        showConfirmButton: true,
      });
      
      setEditingProduct(null);
      setShowForm(false);
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Error al actualizar el producto',
        confirmButtonColor: '#3b82f6',
      });
      console.error(error);
    }
  };

  const handleDeleteProduct = async (id: number): Promise<void> => {
    // Confirmación con SweetAlert
    const result = await Swal.fire({
      title: '¿Estás seguro?',
      text: 'Esta acción no se puede deshacer',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    });

    if (result.isConfirmed) {
      try {
        await productService.delete(id);
        setProducts(products.filter(p => p.id !== id));
        
        Swal.fire({
          icon: 'success',
          title: '¡Producto eliminado!',
          text: 'El producto se ha eliminado exitosamente',
          confirmButtonColor: '#3b82f6',
          timer: 2000,
          showConfirmButton: true,
        });
      } catch (error) {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Error al eliminar el producto',
          confirmButtonColor: '#3b82f6',
        });
        console.error(error);
      }
    }
  };

  const handleEdit = (product: Product): void => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const handleCancelForm = (): void => {
    setShowForm(false);
    setEditingProduct(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Gestión de Productos
          </h1>
          <p className="text-gray-600">
            Sistema para administrar el inventario de productos
          </p>
        </div>

        {/* Botón para nuevo producto */}
        {!showForm && (
          <div className="mb-6">
            <button
              onClick={() => setShowForm(true)}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              + Nuevo Producto
            </button>
          </div>
        )}

        {/* Formulario */}
        {showForm && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h2 className="text-xl font-semibold mb-4">
              {editingProduct ? 'Editar Producto' : 'Crear Nuevo Producto'}
            </h2>
            <ProductForm
              product={editingProduct}
              onSubmit={editingProduct ? handleUpdateProduct : handleCreateProduct}
              onCancel={handleCancelForm}
            />
          </div>
        )}

        {/* Lista de productos */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-800">
              Lista de Productos
            </h2>
          </div>
          
          {loading ? (
            <div className="flex justify-center items-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
          ) : (
            <ProductList
              products={products}
              onEdit={handleEdit}
              onDelete={handleDeleteProduct}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;