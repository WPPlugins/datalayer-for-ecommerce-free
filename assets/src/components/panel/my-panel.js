/**
 * External dependencies
 */
import { Panel, PanelBody, PanelRow } from '@wordpress/components';
import { tag, store, settings, trendingUp } from '@wordpress/icons';
import { __ } from '@wordpress/i18n';

/**
 * Internal dependencies
 */
import NavSection from './nav-section';

const MyPanel = ( { onNavItemChange, activeNavItem } ) => {
	const handleItemClick = ( item ) => {
		onNavItemChange( item );
	};

	return (
		<>
			<Panel>
				<PanelBody
					icon={ tag }
					title="Google Tag Manager"
					initialOpen={ true }
				>
					<PanelRow>
						<NavSection
							activeItem={ activeNavItem }
							onItemClick={ handleItemClick }
							items={ [
								{
									item: 'item-1',
									title: __(
										'Settings',
										'datalayer-for-ecommerce-free'
									),
								},
								{
									item: 'item-2',
									title: __(
										'Tags Synchronization',
										'datalayer-for-ecommerce-free'
									),
								},
								{
									item: 'item-3',
									title: __(
										'Consent Mode',
										'datalayer-for-ecommerce-free'
									),
								},
								{
									item: 'item-4',
									title: __(
										'Server-to-Server',
										'datalayer-for-ecommerce-free'
									),
								}
							] }
						/>
					</PanelRow>
				</PanelBody>
				<PanelBody
					title="Ecommerce"
					icon={ store }
					initialOpen={ true }
				>
					<PanelRow>
						<NavSection
							activeItem={ activeNavItem }
							onItemClick={ handleItemClick }
							items={ [
								{
									item: 'item-5',
									title: __(
										'Settings',
										'datalayer-for-ecommerce-free'
									),
								},
								{
									item: 'item-6',
									title: __(
										'Promotions',
										'datalayer-for-ecommerce-free'
									),
								},
								{
									item: 'item-7',
									title: __(
										'Advanced',
										'datalayer-for-ecommerce-free'
									),
								}
							] }
						/>
					</PanelRow>
				</PanelBody>
				<PanelBody title="Extra" icon={ settings } initialOpen={ true }>
					<PanelRow>
						<NavSection
							activeItem={ activeNavItem }
							onItemClick={ handleItemClick }
							items={ [
								{
									item: 'item-17',
									title: __(
										'Health',
										'datalayer-for-ecommerce-free'
									),
								},
								{
									item: 'item-8',
									title: __(
										'Debug Bar',
										'datalayer-for-ecommerce-free'
									),
								},
								{
									item: 'item-9',
									title: __(
										'Popup Consent Mode',
										'datalayer-for-ecommerce-free'
									),
								},
								{
									item: 'item-10',
									title: __(
										'Post Data',
										'datalayer-for-ecommerce-free'
									),
								},
								{
									item: 'item-11',
									title: __(
										'Catalog Feed',
										'datalayer-for-ecommerce-free'
									),
								},
								{
									item: 'item-12',
									title: __(
										'Help',
										'datalayer-for-ecommerce-free'
									),
								},
								{
									item: 'item-13',
									title:  __(
										'About',
										'datalayer-for-ecommerce-free'
									),
								}
							] }
						/>
					</PanelRow>
				</PanelBody>
				<PanelBody title="Datalayer Reports" icon={ trendingUp } initialOpen={ true }>
					<PanelRow>
						<NavSection
							activeItem={ activeNavItem }
							onItemClick={ handleItemClick }
							items={ [
								{
									item: 'item-14',
									title:  __(
										'Settings',
										'datalayer-for-ecommerce-free'
									),
								},
								{
									item: 'item-15',
									title:  __(
										'Funnels',
										'datalayer-for-ecommerce-free'
									),
								},
								{
									item: 'item-16',
									title:  __(
										'Insights AI',
										'datalayer-for-ecommerce-free'
									),
								}
							] }
						/>
					</PanelRow>
				</PanelBody>
			</Panel>
		</>
	);
};
export default MyPanel;
