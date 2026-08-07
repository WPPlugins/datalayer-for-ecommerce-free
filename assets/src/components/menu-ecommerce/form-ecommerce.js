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

const PageFormEcommerce = () => {
	const { createSuccessNotice, createErrorNotice } =
		useDispatch( noticesStore );

	const dispatch = useDispatch();

	const [ isSaving, setIsSaving ] = useState( false );

	const fieldsFromStore = useSelect(
		( select ) =>
			select( 'shop-datalayer-for-ecommerce-free' ).getSettings(),
		[]
	);

	const isLoading = useSelect(
		( select ) =>
			select( 'shop-datalayer-for-ecommerce-free' ).hasFinishedResolution(
				'getSettings'
			),
		[]
	);

	const getBrands = useSelect(
		( select ) =>
			select( coreDataStore ).getTaxonomies( { type: 'product' } ),
		[]
	);

	const [ fields, setFields ] = useState( {
		data_layer_google_tag_manager_ecommerce_ga4: false,
		data_layer_google_tag_manager_related_product_show: false,
	} );

	const productBrandsOptions = getBrands
		? getBrands.map( ( taxonomy ) => ( {
			label: taxonomy.labels.name,
			value: taxonomy.slug,
		} ) )
		: [];

	productBrandsOptions.unshift( { label: 'Do not use', value: 'none' } );

	const handleChange = useCallback( ( newText, fieldKey ) => {
		setFields( ( prevFields ) => ( {
			...prevFields,
			[ fieldKey ]: newText,
		} ) );
	}, [] );

	useEffect( () => {
		if ( fieldsFromStore ) {
			setFields( ( prevFields ) => ( {
				...prevFields,
				...fieldsFromStore,
			} ) );
		}
	}, [ fieldsFromStore ] );

	const handleSave = async () => {
		try {
			setIsSaving( true );
			await dispatch( 'shop-datalayer-for-ecommerce-free' ).saveSettings(
				{
					data_layer_google_tag_manager_ecommerce_ga4:
					fields.data_layer_google_tag_manager_ecommerce_ga4,
					data_layer_google_tag_manager_related_product_show:
					fields.data_layer_google_tag_manager_related_product_show,
				},
				fields
			);

			setIsSaving( false );

			createSuccessNotice(
				__( 'Settings saved!', 'datalayer-for-ecommerce-free' ),
				{
					type: 'snackbar',
				}
			);
		} catch ( error ) {
			// eslint-disable-next-line no-console
			console.error( 'Error saving settings:', error );
			createErrorNotice( 'An error occurred while saving settings.', {
				type: 'snackbar',
			} );
		}
	};

	const dataLayerGoogleTagManagerEcommerceGa4HelpText = (
		<>
			{ __(
				'Enable to use datalayer only with ',
				'datalayer-for-ecommerce-free'
			) }
			<ExternalLink href="https://developers.google.com/tag-manager/ecommerce-ga4?hl=en">
				Ecommerce (GA4)
			</ExternalLink>
		</>
	);
	const dataLayerGoogleTagManagerProductItemsHelpText = (
		<>
			{ __(
				'Select if product items show ID or SKU',
				'datalayer-for-ecommerce-free'
			) }
		</>
	);
	const dataLayerGoogleTagManagerProductBrandsHelpText = (
		<>
			{ __(
				'Select the taxonomy containing Product Brands',
				'datalayer-for-ecommerce-free'
			) }
		</>
	);
	const dataLayerGoogleTagManagerJavascriptEventAddShippingInfoHelpText = (
		<>
			{ __(
				'Select when the event should be triggered',
				'datalayer-for-ecommerce-free'
			) }
		</>
	);
	const dataLayerGoogleTagManagerJavascriptEventAddPaymentInfoHelpText = (
		<>
			{ __(
				'Select when the event should be triggered',
				'datalayer-for-ecommerce-free'
			) }
		</>
	);
	const dataLayerGoogleTagManagerJavascriptEventViewItemHelpText = (
		<>
			{ __(
				'Select when the view_item event should fire if its a product variable',
				'datalayer-for-ecommerce-free'
			) }
		</>
	);
	const dataLayerGoogleTagManagerVariableProductAsIndividualHelpText = (
		<>
			{ __(
				'Enable to show variable product variants as an individual product',
				'datalayer-for-ecommerce-free'
			) }
		</>
	);
	const dataLayerGoogleTagManagerRelatedProductShowHelpText = (
		<>
			{ __(
				'Enable to show event view_item_list for related product in page product',
				'datalayer-for-ecommerce-free'
			) }
		</>
	);
	const dataLayerGoogleTagManagerDiscountInItemsShowHelpText = (
		<>
			{ __(
				'Enable to show discount in ecommerce.items when product is on sale - ',
				'datalayer-for-ecommerce-free'
			) }
			<ExternalLink href="https://developers.google.com/analytics/devguides/collection/ga4/apply-discount?client_type=gtag">
				{ __( 'Read more', 'datalayer-for-ecommerce-free' ) }
			</ExternalLink>
		</>
	);

	return (
		<div className="my-gutenberg-form">
			<SectionHeader
				title={ __(
					'Ecommerce Settings',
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
					<ToggleControl
						__nextHasNoMarginBottom
						label={ __(
							'DataLayer for WooCommerce Ecommerce GA4',
							'datalayer-for-ecommerce-free'
						) }
						checked={
							fields.data_layer_google_tag_manager_ecommerce_ga4
						}
						onChange={ ( newValue ) =>
							handleChange(
								newValue,
								'data_layer_google_tag_manager_ecommerce_ga4'
							)
						}
						help={ dataLayerGoogleTagManagerEcommerceGa4HelpText }
					/>
					<ToggleControl
						__nextHasNoMarginBottom
						label={ __(
							'Show view_item_list related product',
							'datalayer-for-ecommerce-free'
						) }
						checked={
							fields.data_layer_google_tag_manager_related_product_show
						}
						onChange={ ( newValue ) =>
							handleChange(
								newValue,
								'data_layer_google_tag_manager_related_product_show'
							)
						}
						help={
							dataLayerGoogleTagManagerRelatedProductShowHelpText
						}
					/>
					<div className="form-buttons">
						<Button
							onClick={ handleSave }
							variant="primary"
							disabled={ isSaving }
						>
							{ isSaving ? (
								<>
									<Spinner />
									{ __(
										'Saving',
										'datalayer-for-ecommerce-free'
									) }
								</>
							) : (
								__( 'Save', 'datalayer-for-ecommerce-free' )
							) }
						</Button>
					</div>
					<div className='premium-function'>
						<span>
							<ExternalLink href="https://woocommerce.com/products/datalayer-for-woocommerce/" className='link-premium-function'>
								Unlock with Premium
							</ExternalLink>
						</span>

						<SelectControl
							__next40pxDefaultSize
							__nextHasNoMarginBottom
							disabled
							label={ __(
								'Product Items',
								'datalayer-for-ecommerce-free'
							) }
							value={
								fields.data_layer_google_tag_manager_product_items
							}
							options={ [
								{ label: 'ID', value: 'ID' },
								{ label: 'SKU', value: 'SKU' },
							] }
							onChange={ ( newValue ) =>
								handleChange(
									newValue,
									'data_layer_google_tag_manager_product_items'
								)
							}
							help={ dataLayerGoogleTagManagerProductItemsHelpText }
						/>
						<SelectControl
							__next40pxDefaultSize
							__nextHasNoMarginBottom
							disabled
							label={ __(
								'Product Brands',
								'datalayer-for-ecommerce-free'
							) }
							value={
								fields.data_layer_google_tag_manager_product_brands
							}
							options={ productBrandsOptions }
							onChange={ ( newValue ) =>
								handleChange(
									newValue,
									'data_layer_google_tag_manager_product_brands'
								)
							}
							help={ dataLayerGoogleTagManagerProductBrandsHelpText }
						/>
						<SelectControl
							__next40pxDefaultSize
							__nextHasNoMarginBottom
							disabled
							label={ __(
								'Event add_shipping_info',
								'datalayer-for-ecommerce-free'
							) }
							value={
								fields.data_layer_google_tag_manager_javascript_event_add_shipping_info
							}
							options={ [
								{
									label: 'Shipping selected',
									value: 'Shipping selected',
								},
								{
									label: 'Place order button',
									value: 'Place order button',
								},
							] }
							onChange={ ( newValue ) =>
								handleChange(
									newValue,
									'data_layer_google_tag_manager_javascript_event_add_shipping_info'
								)
							}
							help={
								dataLayerGoogleTagManagerJavascriptEventAddShippingInfoHelpText
							}
						/>
						<SelectControl
							__next40pxDefaultSize
							__nextHasNoMarginBottom
							disabled
							label={ __(
								'Event add_payment_info',
								'datalayer-for-ecommerce-free'
							) }
							value={
								fields.data_layer_google_tag_manager_javascript_event_add_payment_info
							}
							options={ [
								{
									label: 'Payment selected',
									value: 'Payment selected',
								},
								{
									label: 'Place order button',
									value: 'Place order button',
								},
							] }
							onChange={ ( newValue ) =>
								handleChange(
									newValue,
									'data_layer_google_tag_manager_javascript_event_add_payment_info'
								)
							}
							help={
								dataLayerGoogleTagManagerJavascriptEventAddPaymentInfoHelpText
							}
						/>
						<SelectControl
							__next40pxDefaultSize
							__nextHasNoMarginBottom
							disabled
							label={ __(
								'Variable product event view_item',
								'datalayer-for-ecommerce-free'
							) }
							value={
								fields.data_layer_google_tag_manager_javascript_event_view_item
							}
							options={ [
								{
									label: 'Parent product page view',
									value: 'Parent product page view',
								},
								{
									label: 'When selecting a variation',
									value: 'When selecting a variation',
								},
								{
									label: 'Parent product page view and When selecting a variation',
									value: 'Parent product page view and When selecting a variation',
								},
							] }
							onChange={ ( newValue ) =>
								handleChange(
									newValue,
									'data_layer_google_tag_manager_javascript_event_view_item'
								)
							}
							help={
								dataLayerGoogleTagManagerJavascriptEventViewItemHelpText
							}
						/>
						<ToggleControl
							__nextHasNoMarginBottom
							disabled
							label={ __(
								'Variable product as individual product',
								'datalayer-for-ecommerce-free'
							) }
							checked={
								fields.data_layer_google_tag_manager_variable_product_as_individual
							}
							onChange={ ( newValue ) =>
								handleChange(
									newValue,
									'data_layer_google_tag_manager_variable_product_as_individual'
								)
							}
							help={
								dataLayerGoogleTagManagerVariableProductAsIndividualHelpText
							}
						/>
						<ToggleControl
							__nextHasNoMarginBottom
							disabled
							label={ __(
								'Show discount in ecommerce.items when product is on sale',
								'datalayer-for-ecommerce-free'
							) }
							checked={
								fields.data_layer_google_tag_manager_discount_in_items_show
							}
							onChange={ ( newValue ) =>
								handleChange(
									newValue,
									'data_layer_google_tag_manager_discount_in_items_show'
								)
							}
							help={
								dataLayerGoogleTagManagerDiscountInItemsShowHelpText
							}
						/>
					</div>
				</>
			) }
		</div>
	);
};
export default PageFormEcommerce;
