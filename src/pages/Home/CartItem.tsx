import { Add, Remove, Delete } from "@mui/icons-material";

interface Props {
  name: string;
  qty: number;
  price: number;
  increase: () => void;
  decrease: () => void;
  remove: () => void;
}

const CartItem = ({ name, qty, price, increase, decrease, remove }: Props) => {
  return (
    <div className="cart-item">
      <div>
        <b>{name}</b>

        <div className="qty-controls">
          <button onClick={decrease}>
            <Remove fontSize="small"/>
          </button>

          {qty}

          <button onClick={increase}>
            <Add fontSize="small"/>
          </button>
        </div>
      </div>

      <div>
        ₹{price * qty}

        <button onClick={remove}>
          <Delete fontSize="small"/>
        </button>
      </div>
    </div>
  );
};

export default CartItem;