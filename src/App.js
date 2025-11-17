import { RouteS, Route, Link, Routes } from 'react-router-dom';
import Home from './pages/home/Home.js';
import Merchant from './pages/merchant/Merchant';
import DetailDelivery from './pages/detailDelivery/DetailDelivery';
import OrderLoading from './pages/orderLoading/OrderLoading';
import OrderSucces from './pages/orderSucces/OrderSucces';
import MenuExpand from './pages/menuExpand/MenuExpand';
import MenuScroling from './pages/menuScroling/MenuScroling';
import {ListMenu} from './pages/listMenu/ListMenu';
import DetailItem from './pages/DetailItem/DetailItem';

function App() {
  return (
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='list' element={<Merchant/>}/>
      <Route path='/detail-delivery' element={<DetailDelivery/>}/>
      <Route path='/order-loading' element={<OrderLoading/>}/>
      <Route path='/order-succes' element={<OrderSucces/>}/>
      <Route path='/merchant' element={<MenuExpand/>}/>
      <Route path='/menu-merchant' element={<MenuScroling/>}/>
      <Route path='/list-menu' element={<ListMenu/>}/>
      <Route path='/detail-item' element={<DetailItem/>}/>
    </Routes>
  );
}

export default App;
