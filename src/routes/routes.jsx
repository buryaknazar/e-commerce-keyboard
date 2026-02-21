import React from 'react';
import RootLayout from '../layouts/RootLayout.jsx';
import { PATHS } from '../constants/paths.js';

const Home = React.lazy(() => import('../pages/Home/Home.jsx'));
const Products = React.lazy(() => import('../pages/Products/Products.jsx'));
const Modding = React.lazy(() => import('../pages/Modding/Modding.jsx'));
const Order = React.lazy(() => import('../pages/Order/Order.jsx'));
const Delivery = React.lazy(() => import('../pages/Delivery/Delivery.jsx'));
const Blog = React.lazy(() => import('../pages/Blog/Blog.jsx'));
const Loader = React.lazy(() => import('../pages/Loader.jsx'));
const NotFound = React.lazy(() => import('../pages/NotFound.jsx'));

export const routes = [
	{
		path: PATHS.home,
		Component: RootLayout,
		children: [
			{
				index: true,
				element: (
					<React.Suspense fallback={<Loader />}>
						<Home />
					</React.Suspense>
				),
			},
			{
				index: true,
				element: (
					<React.Suspense fallback={<Loader />}>
						<Products />
					</React.Suspense>
				),
			},
			{
				index: true,
				element: (
					<React.Suspense fallback={<Loader />}>
						<Modding />
					</React.Suspense>
				),
			},
			{
				index: true,
				element: (
					<React.Suspense fallback={<Loader />}>
						<Order />
					</React.Suspense>
				),
			},
			{
				index: true,
				element: (
					<React.Suspense fallback={<Loader />}>
						<Delivery />
					</React.Suspense>
				),
			},
			{
				index: true,
				element: (
					<React.Suspense fallback={<Loader />}>
						<Blog />
					</React.Suspense>
				),
			},
		],
	},
	{
		path: '*',
		element: (
			<React.Suspense fallback={<Loader />}>
				<NotFound />
			</React.Suspense>
		),
	},
];
