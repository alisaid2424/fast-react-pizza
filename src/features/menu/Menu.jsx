import { useEffect } from 'react';
import MenuItem from './MenuItem';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMenu } from '../../store/menu/menuSlice';
import Loader from '../../ui/Loader';

const Menu = () => {
  const dispatch = useDispatch();
  const {items , loading , error} = useSelector(state => state.menu);

  // Fetch menu from API
  useEffect(() => {
      dispatch(fetchMenu());
  },[dispatch]);

  if (loading) return <Loader />;

  if (error) return <div>Error: {error}</div>;

  return (
    <ul className="divide-y divide-stone-200 px-2">
      {items.map((pizza) => (
        <MenuItem pizza={pizza} key={pizza.id} />
      ))}
    </ul>
  );
}
export default Menu;
