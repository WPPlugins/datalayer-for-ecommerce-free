/**
 * External dependencies
 */
import { useState, useEffect } from '@wordpress/element';
import { useSelect } from '@wordpress/data';

/**
 * Internal dependencies
 */
import '../../scss/index.scss';
import PageFormGtm from '../menu-gtm/form-gtm';
import PageFormTags from '../menu-gtm/form-tags';
import PageFormConsentMode from '../menu-gtm/form-consent-mode';
import PageFormServerToServer from '../menu-gtm/form-server-to-server';
import PageFormEcommerce from '../menu-ecommerce/form-ecommerce';
import PageFormEcommercePromotions from '../menu-ecommerce/form-ecommerce-promotions';
import PageFormEcommerceAdvanced from '../menu-ecommerce/form-ecommerce-advanced';
import PageFormDebug from '../menu-extra/form-debug';
import PageHealthCheck from '../menu-extra/health-check';
import PagePopupConsentMode from '../menu-extra/popup-consent-mode';
import PagePostData from '../menu-extra/form-post-data';
import PageCatalogFeed from '../menu-extra/form-catalog-feed';
import PageHelp from '../menu-extra/help';
import About from '../menu-extra/about';
import MyPanel from '../panel/my-panel';
import '../../store';
import ImageDatalayerForWooCommerce from '../../../img/logo-datalayer-for-ecommerce-free.png';
import PageFormAiSettings from "../menu-ai/form-ai-settings";
import PageAiReports from "../menu-ai/ai-reports-funnel";
import PageAiInsights from "../menu-ai/ai-reports-insights";

const AdminPage = () => {
	const [ activeNavItem, setActiveNavItem ] = useState( 'item-1' );

	const handleNavItemChange = ( item ) => {
		setActiveNavItem( item );
	};

	useSelect( ( select ) =>
		select( 'shop-datalayer-for-ecommerce-free' ).getSettings()
	);

	useEffect( () => {
		const activeComponent =
			window.localStorage.getItem( 'activeComponent' );
		if ( activeComponent ) {
			handleNavItemChange( activeComponent );
			window.localStorage.removeItem( 'activeComponent' );
		}
	}, [] );

	return (
		<div>
			<div className="wrap datalayer-for-ecommerce-free">
				<div
					className={
						'content-sidebar-datalayer-for-ecommerce-free-wrap'
					}
				>
					<div className={ 'logoDatalayer' }>
						<img
							src={ ImageDatalayerForWooCommerce }
							width={ '100' }
							alt="Datalayer for WooCommerce Icon"
						/>
					</div>
					<MyPanel
						onNavItemChange={ handleNavItemChange }
						activeNavItem={ activeNavItem }
					/>
				</div>
				<div
					className={ 'content-form-datalayer-for-ecommerce-free-wrap' }
				>
					{ activeNavItem === 'item-1' && <PageFormGtm /> }
					{ activeNavItem === 'item-2' && <PageFormTags /> }
					{ activeNavItem === 'item-3' && <PageFormConsentMode /> }
					{ activeNavItem === 'item-4' && <PageFormServerToServer /> }
					{ activeNavItem === 'item-5' && <PageFormEcommerce /> }
					{ activeNavItem === 'item-6' && (
						<PageFormEcommercePromotions />
					) }
					{ activeNavItem === 'item-7' && (
						<PageFormEcommerceAdvanced />
					) }
					{ activeNavItem === 'item-17' && <PageHealthCheck /> }
					{ activeNavItem === 'item-8' && <PageFormDebug /> }
					{ activeNavItem === 'item-9' && <PagePopupConsentMode /> }
					{ activeNavItem === 'item-10' && <PagePostData /> }
					{ activeNavItem === 'item-11' && <PageCatalogFeed /> }
					{ activeNavItem === 'item-12' && <PageHelp /> }
					{ activeNavItem === 'item-13' && <About /> }
					{ activeNavItem === 'item-14' && <PageFormAiSettings /> }
					{ activeNavItem === 'item-15' && <PageAiReports /> }
					{ activeNavItem === 'item-16' && <PageAiInsights /> }
				</div>
			</div>
		</div>
	);
};
export default AdminPage;
