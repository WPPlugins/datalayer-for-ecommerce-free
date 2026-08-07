/**
 * External dependencies
 */
import { useCallback, useEffect, useState } from '@wordpress/element';
import { useDispatch, useSelect } from '@wordpress/data';
import {
	Button,
	ToggleControl,
	SelectControl,
	Spinner,
	ExternalLink,
} from '@wordpress/components';
import { store as noticesStore } from '@wordpress/notices';
import { SectionHeader } from '@woocommerce/components';
import { __ } from '@wordpress/i18n';
import { store as coreDataStore } from '@wordpress/core-data';

import FunnelDashboard from './FunnelDashboard';

const PageAiReports = () => {

	const { getFields, isLoading, getBrands } = useSelect(
		( select ) => ( {
			getFields: select( 'shop-datalayer-for-ecommerce-free' ).getState(),
			isLoading: select(
				'shop-datalayer-for-ecommerce-free'
			).hasFinishedResolution( 'getSettings' ),
			getBrands: select( coreDataStore ).getTaxonomies( {
				type: 'product',
			} ),
		} ),
		[]
	);

	return (
		<div className="my-gutenberg-form">
			<SectionHeader
				title={ __(
					'Datalayer Conversion Funnel',
					'datalayer-for-ecommerce-free'
				) }
			/>
			{ ! isLoading ? (
				<Spinner
					style={ {
						height: 'calc(4px * 20)',
						width: 'calc(4px * 20)',
					} }
				/>
			) : (
				<>
					<div className='premium-function'>
					<span>
						<ExternalLink href="https://woocommerce.com/products/datalayer-for-woocommerce/" className='link-premium-function'>
							Unlock with Premium
						</ExternalLink>
					</span>
						<FunnelDashboard />
					</div>
				</>
			) }
		</div>
	);
};
export default PageAiReports;
