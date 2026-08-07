/**
 * External dependencies
 */
import { addFilter } from '@wordpress/hooks';
import { __ } from '@wordpress/i18n';

/**
 * Internal dependencies
 */
import AdminPage from './components/admin-page/admin-page';

/**
 * Filter for adding our page to the list of WooCommerce Admin pages
 */
addFilter(
	'woocommerce_admin_pages_list',
	'datalayer-for-ecommerce-free',
	( pages ) => {
		pages.push( {
			breadcrumbs: [
				'',
				wcSettings.woocommerceTranslation,
				__( 'Datalayer for WooCommerce FREE', 'datalayer-for-ecommerce-free' ),
			],
			capability: 'manage_options',
			container: AdminPage,
			path: '/datalayer-for-ecommerce-free',
			wpOpenMenu: 'toplevel_page_woocommerce',
			title: __(
				'Datalayer for WooCommerce FREE',
				'datalayer-for-ecommerce-free'
			),
			navArgs: {
				id: 'datalayer-for-ecommerce-free',
			},
		} );

		return pages;
	}
);
