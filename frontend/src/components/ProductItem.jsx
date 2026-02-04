import PropTypes from "prop-types";

const ProductItem = ({ product, onDelete }) => {
  const imageUrl = product.image
    ? `http://localhost:5000/uploads/${product.image}`
    : "/placeholder-image.jpg";

  return (
    <div className="bg-white overflow-hidden shadow rounded-lg">
      <div className="h-48 bg-gray-200">
        <img
          src={imageUrl}
          alt={product.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.src = "/placeholder-image.jpg";
          }}
        />
      </div>
      <div className="p-4">
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          {product.name}
        </h3>
        <p className="text-gray-600 text-sm mb-2">{product.description}</p>
        <p className="text-lg font-bold text-indigo-600 mb-4">
          ${product.price}
        </p>
        <div className="flex space-x-2">
          <a
            href={`/products/${product.id}/edit`}
            className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-2 px-4 rounded text-center">
            Edit
          </a>
          <button
            onClick={() => onDelete(product.id)}
            className="flex-1 bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

ProductItem.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    image: PropTypes.string,
  }).isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default ProductItem;
