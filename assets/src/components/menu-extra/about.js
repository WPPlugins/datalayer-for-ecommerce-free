/**
 * External dependencies
 */
import { SectionHeader } from '@woocommerce/components';
import { __ } from '@wordpress/i18n';

const About = () => {
	return (
		<div className="my-gutenberg-form">
			<SectionHeader
				title={ __( 'About', 'datalayer-for-ecommerce-free' ) }
			/>
			<p>
				= 6.1.0 - 2026-12-23 =
				<br/>
				* New: Option Purchase value without shipping (Ecommerce Advanced) - leave shipping out of the purchase value sent to GA4, as Google recommends
				<br/>
				* Update: The Premium preview screens now show the newest options of Datalayer for WooCommerce (Consent Mode regions, URL Passthrough and Ads Data Redaction, GTM installation code, Remember guest customers, Recover purchases, report data retention)
				<br/>
				* Fix: PHP warning (undefined array key) for the Show user info setting when it had never been saved
				<br/>
				* Support: Support -> WP 7.2 WC 11.3.2
				<br/>
				<br/>
				<br/>
				= 6.0.0 - 2026-10-22 =
				<br/>
				* Update: The purchase event now reports the order's own currency instead of the store's base currency, fixing multi-currency stores
				<br/>
				* Update: Customer phone number is now formatted as a full international number (E.164), using the billing country of the order
				<br/>
				* Fix: Purchase event firing when the thank-you page is loaded inside an iframe
				<br/>
				* Fix: Phone number wrongly formatted when typed with a leading +, 00, (0) or a trunk zero
				<br/>
				* Support: Support -> WP 7.1 WC 11.1.2
				<br/>
				<br/>
				<br/>
				= 5.5.2 - 2026-09-11 =
				<br/>
				* Update: Plugin display name updated to comply with WordPress.org directory naming guidelines
				<br/>
				* Fix: "Requires at least" now declares only the major WordPress version
				<br/>
				* Fix: Added sanitize_callback to the settings registered via register_setting()
				<br/>
				<br/>
				<br/>
				= 5.5.1 - 2026-09-09 =
				<br/>
				* Support: Support -> WP 7.1 WC 11.1.0
				<br/>
				<br/>
				<br/>
				= 5.5.0 - 2026-08-06 =
				<br/>
				* New: Option Trigger Purchase only once - prevents a duplicate purchase event when the customer refreshes the thank you page
				<br/>
				* New: Option Purchase value without tax
				<br/>
				* Support: Support -> WP 7.0.3 WC 11.0.0
				<br/>
				<br/>
				<br/>
				= 5.1.0 - 2026-03-05 =
				<br/>
				* Update: Packages dependencies
				<br/>
				* Support: Support -> WP 6.9 WC 10.5.3
				<br/>
				<br/>
				<br/>
				= 4.8.0 - 2025-05-14 =
				<br/>
				* Support: Support -> WP 6.8.1 WC 9.8.5
				<br/>
				<br/>
				<br/>
				= 4.6.0 - 2025-01-29 =
				<br/>
				* Update: Packages dependencies
				<br/>
				* Support: Support -> WP 6.7.1 WC 9.6.0
				<br/>
				<br/>
				<br/>
				= 4.3.0 - 2024-10-28 =
				<br/>
				* New: Option Show view_item_list related product in product page
				<br/>
				* Support: Support -> WP 6.6.2 WC 9.3.3
				<br/>
				<br/>
				<br/>
				= 4.0.0 - 2024-07-03 =
				<br/>
				* Remove: Option DataLayer for WooCommerce Enhanced Ecommerce removed
				<br/>
				* Support: Support -> WP 6.5.5 WC 9.0.2
				<br/>
				<br/>
				<br/>
				= 3.4.0 - 2024-06-10 =
				<br/>
				* Update: Push Datalayer function without jQuery
				<br/>
				* Update: Get Country Code Phone Number User
				<br/>
				* Support: Support -> WP 6.5.3 WC 8.9.2
				<br/>
				<br/>
				<br/>
				= 3.3.0 - 2024-03-27 =
				<br/>
				* New: Parameter item_category with multiples categories in all events
				<br/>
				* Fix: Php 8.2 deprecated function get options
				<br/>
				* Fix: Product tax update in item price
				<br/>
				* Support: Support -> WP 6.4.3 WC 8.7.0
				<br/>
				<br/>
				<br/>
				= 3.2.0 - 2023-12-15 =
				<br/>
				* Update: Compatibility with multicurrency WPML plugin
				<br/>
				* Support: Support -> WP 6.4.2 WC 8.4.0
				<br/>
				<br/>
				<br/>
				= 3.1.0 - 2023-11-29 =
				<br/>
				* Update: Select only one datalayer type in ecommerce settings
				<br/>
				* Support: Support -> WP 6.4.1 WC 8.3.1
				<br/>
				<br/>
				<br/>
				= 3.0.0 - 2023-10-30 =
				<br/>
				* New: Full compatibility with WooCommerce Blocks
				<br/>
				* New: New Modern Admin Page
				<br/>
				* Support: Support -> WP 6.3.2 WC 8.2.1
				<br/>
				<br/>
				<br/>
				= 2.7.0 - 2023-06-21 =
				<br/>
				* New: Select if user information show or not when logged
				<br/>
				* New: Full Compatibility HPOS - High-Performance order storage (COT)
				<br/>
				* Support: Support -> WP 6.2.2 WC 7.8.0
				<br/>
				<br/>
				<br/>
				= 2.4.0 - 2023-03-29 =
				<br/>
				* Support: Support -> WP 6.1.1 WC 7.5.1
				<br/>
				* Update: optimization and improvement of the code that triggers the events
				<br/>
				<br/>
				<br/>
				= 2.0.2 - 2022-09-21 =
				<br/>
				* Support: WP 6.0.2 WC 6.9.3
				<br/>
				* Fix: Multisite full support check WooCommerce Active
				<br/>
				<br/>
				<br/>
				= 2.0.0 - 2022-06-22 =
				<br/>
				* First Release
				<br/>
			</p>
		</div>
	);
};
export default About;
