import { useDispatch } from 'react-redux';
import Button from '../../ui/Button';
import { useParams } from 'react-router-dom';
import { fetchOrder, updateOrder } from '../../store/order/orderSlice';


const UpdateOrder = () => {
  const dispatch = useDispatch();
  const { orderId } = useParams();

  const handleUpdate = () => {
    const updateObj = { priority: true };
    dispatch(updateOrder({ id: orderId, updateObj })).then(() => {
      dispatch(fetchOrder(orderId));
    });
  };

  return (
    <div className="text-right">
      <Button type="primary" onClick={handleUpdate}>
        Make priority
      </Button>
    </div>
  );
}

export default UpdateOrder;
