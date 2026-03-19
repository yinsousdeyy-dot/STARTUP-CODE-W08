export default function OrderCard({ product, price, quantity, onIncrease, onDecrease }) {
  return (
    <div className="order flex justify-between items-center border p-4 mb-2 rounded shadow-sm">
      <div>
        <h4 className="font-bold text-lg">{product}</h4>
        <small className="text-gray-500">${price} per unit</small>
      </div>

      <div className="order-quantity flex items-center gap-4">
        {/* Trigger the decrease function */}
        <div 
          onClick={onDecrease} 
          className="order-button px-3 py-1 bg-gray-200 rounded cursor-pointer hover:bg-red-200"
        >
          -
        </div>
        
        <div className="text-center">
          <h4 className="font-bold">{quantity}</h4>
          <small className="text-blue-600 font-medium">
            ${(price * quantity).toFixed(2)}
          </small>
        </div>

        {/* Trigger the increase function */}
        <div 
          onClick={onIncrease} 
          className="order-button px-3 py-1 bg-gray-200 rounded cursor-pointer hover:bg-green-200"
        >
          +
        </div>
      </div>
    </div>
  );
}