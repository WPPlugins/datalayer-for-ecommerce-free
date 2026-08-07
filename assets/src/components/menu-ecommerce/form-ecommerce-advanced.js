/**
 * External dependencies
 */
import { useCallback, useEffect, useState } from '@wordpress/element';
import { useDispatch, useSelect } from '@wordpress/data';
import { Button, ToggleControl, Spinner, ExternalLink } from '@wordpress/components';
import { store as noticesStore } from '@wordpress/notices';
import { SectionHeader } from '@woocommerce/components';
import { __ } from '@wordpress/i18n';

const PageFormEcommerceAdvanced = () => {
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

	const [ fields, setFields ] = useState( {
		data_layer_google_tag_manager_purchase_only_once: false,
		data_layer_google_tag_manager_show_user_info: false,
		data_layer_google_tag_manager_purchase_value_without_tax: false,
	} );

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
					data_layer_google_tag_manager_purchase_only_once:
						fields.data_layer_google_tag_manager_purchase_only_once,
					data_layer_google_tag_manager_show_user_info:
						fields.data_layer_google_tag_manager_show_user_info,
					data_layer_google_tag_manager_purchase_value_without_tax:
						fields.data_layer_google_tag_manager_purchase_value_without_tax,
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

	const dataLayerGoogleTagManagerPurchaseOnlyOnceHelpText = (
		<>
			{ __(
				'When a user refreshes the thank you page, the purchase event is not sent again. Prevent duplicate transactions in analytics',
				'datalayer-for-ecommerce-free'
			) }
		</>
	);
	const dataLayerGoogleTagManagerShowUserInfoHelpText = (
		<>
			{ __(
				'Enable this option if user information show when logged',
				'datalayer-for-ecommerce-free'
			) }
		</>
	);
	const dataLayerGoogleTagManagerJavascriptEventsHelpText = (
		<>
			{ __(
				'Enable this option via javascript as an alternative when your theme fails to load the hook add_to_cart with php',
				'datalayer-for-ecommerce-free'
			) }
		</>
	);
	const dataLayerGoogleTagManagerPurchaseValueWithoutTaxHelpText = (
		<>
			{ __(
				'When enabled, the purchase event value will exclude taxes',
				'datalayer-for-ecommerce-free'
			) }
		</>
	);

	return (
		<div className="my-gutenberg-form">
			<SectionHeader
				title={ __(
					'Ecommerce Advanced',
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
							'Trigger Purchase only once',
							'datalayer-for-ecommerce-free'
						) }
						checked={
							fields.data_layer_google_tag_manager_purchase_only_once
						}
						onChange={ ( newValue ) =>
							handleChange(
								newValue,
								'data_layer_google_tag_manager_purchase_only_once'
							)
						}
						help={
							dataLayerGoogleTagManagerPurchaseOnlyOnceHelpText
						}
					/>
					<ToggleControl
						__nextHasNoMarginBottom
						label={ __(
							'Show user info',
							'datalayer-for-ecommerce-free'
						) }
						checked={
							fields.data_layer_google_tag_manager_show_user_info
						}
						onChange={ ( newValue ) =>
							handleChange(
								newValue,
								'data_layer_google_tag_manager_show_user_info'
							)
						}
						help={ dataLayerGoogleTagManagerShowUserInfoHelpText }
					/>
					<ToggleControl
						__nextHasNoMarginBottom
						label={ __(
							'Purchase value without tax',
							'datalayer-for-ecommerce-free'
						) }
						checked={
							fields.data_layer_google_tag_manager_purchase_value_without_tax
						}
						onChange={ ( newValue ) =>
							handleChange(
								newValue,
								'data_layer_google_tag_manager_purchase_value_without_tax'
							)
						}
						help={
							dataLayerGoogleTagManagerPurchaseValueWithoutTaxHelpText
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

						<ToggleControl
							__nextHasNoMarginBottom
							disabled
							label={ __(
								'Events with Javascript',
								'datalayer-for-ecommerce-free'
							) }
							checked={
								fields.data_layer_google_tag_manager_javascript_events
							}
							onChange={ ( newValue ) =>
								handleChange(
									newValue,
									'data_layer_google_tag_manager_javascript_events'
								)
							}
							help={
								dataLayerGoogleTagManagerJavascriptEventsHelpText
							}
						/>
					</div>
				</>
			) }
		</div>
	);
};
export default PageFormEcommerceAdvanced;
