import { Outlet, NavLink } from 'react-router';
import { PATHS } from '../constants/paths.js';

const RootLayout = () => {
	return (
		<>
			<nav>
				<NavLink to={PATHS.home}>Home</NavLink>
				<NavLink to={PATHS.products}>Products</NavLink>
				<NavLink to={PATHS.modding}>Modding</NavLink>
				<NavLink to={PATHS.order}>Order</NavLink>
				<NavLink to={PATHS.delivery}>Delivery</NavLink>
				<NavLink to={PATHS.blog}>Blog</NavLink>
			</nav>
			<Outlet />
		</>
	);
};

export default RootLayout;
