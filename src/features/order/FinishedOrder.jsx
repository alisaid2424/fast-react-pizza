import { useDispatch } from 'react-redux';
import Button from '../../ui/Button';
import { useNavigate } from 'react-router-dom';
import { clearCart } from '../../store/cartSlice';
import { updateName } from '../../store/user/userSlice';

const FinishedOrder = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleBackHome = () => {
    dispatch(clearCart());
    dispatch(updateName(''));
    navigate(`/`);
  };

  return (
    <div className="text-right">
      <Button type="primary" onClick={handleBackHome}>
        Finish Order
      </Button>
    </div>
  );
};

export default FinishedOrder;
