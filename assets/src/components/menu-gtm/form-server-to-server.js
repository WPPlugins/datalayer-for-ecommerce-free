/**
 * External dependencies
 */
import { useCallback, useEffect, useState } from '@wordpress/element';
import { useDispatch, useSelect } from '@wordpress/data';
import {
	TextControl,
	Button,
	ToggleControl,
	SelectControl,
	Tip,
	Notice,
	Spinner,
	ExternalLink,
} from '@wordpress/components';
import { store as noticesStore } from '@wordpress/notices';
import { SectionHeader } from '@woocommerce/components';
import { __ } from '@wordpress/i18n';

const PageFormServerToServer = () => {
	const { createSuccessNotice, createErrorNotice } =
		useDispatch( noticesStore );

	const dispatch = useDispatch();

	const [ isSaving, setIsSaving ] = useState( false );

	const [ statusOrder ] = useState( [] );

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
		data_layer_google_tag_manager_server_to_server_container_url: '',
		data_layer_google_tag_manager_server_to_server_measurement_id: '',
		data_layer_google_tag_manager_server_to_server_preview_request_header:
			'',
		data_layer_google_tag_manager_server_to_server_save_cookie_order: '',
		data_layer_google_tag_manager_server_to_server_purchase_event: '',
		data_layer_google_tag_manager_server_to_server_status_purchase_event:
			'',
		data_layer_google_tag_manager_server_to_server_order_pay_event: '',
		data_layer_google_tag_manager_server_to_server_status_order_pay_event:
			'',
		data_layer_google_tag_manager_server_to_server_refund_event: '',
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

	const saveCookiesHelp = (
		<>
			{ __( 'Saves tracking cookies to the order at checkout. Filtered by consent:', 'datalayer-for-ecommerce-free' ) }
			{ ' ' }
			<strong>{ __( 'ad_storage denied', 'datalayer-for-ecommerce-free' ) }</strong>
			{ __( ': Google Ads cookies not saved;', 'datalayer-for-ecommerce-free' ) }
			{ ' ' }
			<strong>{ __( 'ad_user_data denied', 'datalayer-for-ecommerce-free' ) }</strong>
			{ __( ': Meta, TikTok, Microsoft and Pinterest cookies not saved.', 'datalayer-for-ecommerce-free' ) }
			{ ' ' }
			{ __( 'The event is still sent without those cookies if analytics_storage is granted.', 'datalayer-for-ecommerce-free' ) }
		</>
	);

	const dataLayerPreviewRequestHeader = (
		<>
			{ __(
				'Insert preview request header to test manually send a preview request. ',
				'datalayer-for-ecommerce-free'
			) }
			<ExternalLink href="https://woocommerce.com/document/datalayer-for-woocommerce/#server-to-server-request-header">
				{ __( 'Read more', 'datalayer-for-ecommerce-free' ) }

			</ExternalLink>
		</>
	);

	const handleSave = async () => {
		try {
			setIsSaving( true );
			await dispatch( 'shop-datalayer-for-ecommerce-free' ).saveSettings(
				{
					data_layer_google_tag_manager_server_to_server_container_url:
					fields.data_layer_google_tag_manager_server_to_server_container_url,
					data_layer_google_tag_manager_server_to_server_measurement_id:
					fields.data_layer_google_tag_manager_server_to_server_measurement_id,
					data_layer_google_tag_manager_server_to_server_preview_request_header:
					fields.data_layer_google_tag_manager_server_to_server_preview_request_header,
					data_layer_google_tag_manager_server_to_server_save_cookie_order:
					fields.data_layer_google_tag_manager_server_to_server_save_cookie_order,
					data_layer_google_tag_manager_server_to_server_purchase_event:
					fields.data_layer_google_tag_manager_server_to_server_purchase_event,
					data_layer_google_tag_manager_server_to_server_status_purchase_event:
					fields.data_layer_google_tag_manager_server_to_server_status_purchase_event,
					data_layer_google_tag_manager_server_to_server_order_pay_event:
					fields.data_layer_google_tag_manager_server_to_server_order_pay_event,
					data_layer_google_tag_manager_server_to_server_status_order_pay_event:
					fields.data_layer_google_tag_manager_server_to_server_status_order_pay_event,
					data_layer_google_tag_manager_server_to_server_refund_event:
					fields.data_layer_google_tag_manager_server_to_server_refund_event,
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

	const isFirstPurchaseEventToggleChecked =
		fields.data_layer_google_tag_manager_server_to_server_purchase_event;
	const isFirstOrderPayEventToggleChecked =
		fields.data_layer_google_tag_manager_server_to_server_order_pay_event;


	return (
		<div className="my-gutenberg-form">
			<SectionHeader
				title={ __(
					'Google Tag Manager Server-to-Server',
					'datalayer-for-ecommerce-free'
				) }
			/>
			<div className="form-legend">
				<Tip>
					{ __(
						'Use this feature to send events directly to GTM server side.',
						'datalayer-for-ecommerce-free'
					) }
					<br />
					{ __(
						'Please note: This is an advanced feature. Recommended for experienced users only.',
						'datalayer-for-ecommerce-free'
					) }{ ' ' }
					<ExternalLink href="https://developers.google.com/tag-platform/tag-manager/server-side/send-data?hl=en&option=GTM#3_optional_send_data_from_sources_other_than_websites">
						{ __( 'Read more', 'datalayer-for-ecommerce-free' ) }
					</ExternalLink>
				</Tip>
				<br />
				<br />
			</div>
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
								<ExternalLink href="https://woocommerce.com/products/datalayer-for-woocommerce/"
											  className='link-premium-function'>
									Unlock with Premium
								</ExternalLink>
							</span>
							<TextControl
								__next40pxDefaultSize
								__nextHasNoMarginBottom
								disabled
								label={ __(
									'Google Server Container Url',
									'datalayer-for-ecommerce-free'
								) }
								value={
									fields.data_layer_google_tag_manager_server_to_server_container_url
								}
								onChange={ ( newValue ) =>
									handleChange(
										newValue,
										'data_layer_google_tag_manager_server_to_server_container_url'
									)
								}
								help={ __(
									'Insert GTM Server container URL',
									'datalayer-for-ecommerce-free'
								) }
							/>
							<TextControl
								__next40pxDefaultSize
								__nextHasNoMarginBottom
								disabled
								label={ __(
									'Measurement ID GA4',
									'datalayer-for-ecommerce-free'
								) }
								value={
									fields.data_layer_google_tag_manager_server_to_server_measurement_id
								}
								onChange={ ( newValue ) =>
									handleChange(
										newValue,
										'data_layer_google_tag_manager_server_to_server_measurement_id'
									)
								}
								help={ __(
									'Insert Measurement ID GA4. Example: G-G999999999',
									'datalayer-for-ecommerce-free'
								) }
							/>
							<TextControl
								__next40pxDefaultSize
								__nextHasNoMarginBottom
								disabled
								label={ __(
									'Preview Request Header',
									'datalayer-for-ecommerce-free'
								) }
								value={
									fields.data_layer_google_tag_manager_server_to_server_preview_request_header
								}
								onChange={ ( newValue ) =>
									handleChange(
										newValue,
										'data_layer_google_tag_manager_server_to_server_preview_request_header'
									)
								}
								help={ dataLayerPreviewRequestHeader }
							/>
							<ToggleControl
								__nextHasNoMarginBottom
								disabled
								label={ __(
									'Save Cookies in Order',
									'datalayer-for-ecommerce-free'
								) }
								checked={
									fields.data_layer_google_tag_manager_server_to_server_save_cookie_order
								}
								onChange={ ( newValue ) =>
									handleChange(
										newValue,
										'data_layer_google_tag_manager_server_to_server_save_cookie_order'
									)
								}
								help={ saveCookiesHelp }
							/>
							<div className="datalayer-s2s-consent-notice">
								<Tip>
									{ __( 'Only', 'datalayer-for-ecommerce-free' ) }
									{ ' ' }<strong>analytics_storage</strong>{ ' ' }
									{ __( 'controls whether the event is sent. Ad consent (ad_storage, ad_user_data) only determines which attribution cookies travel with it.', 'datalayer-for-ecommerce-free' ) }
								</Tip>
							</div>
							{ fields.data_layer_google_tag_manager_server_to_server_purchase_event && (
								<Notice status="warning" isDismissible={ false } style={{marginBottom: '20px'}}>
									{ __(
										'When S2S Purchase is active, the browser-side purchase event is intentionally suppressed. The event will not appear in browser DevTools or Tag Assistant — it is sent directly from your server. This is expected behavior.',
										'datalayer-for-ecommerce-free'
									) }
								</Notice>
							) }
							<ToggleControl
								__nextHasNoMarginBottom
								disabled
								label={ __(
									'Purchase Event',
									'datalayer-for-ecommerce-free'
								) }
								checked={
									fields.data_layer_google_tag_manager_server_to_server_purchase_event
								}
								onChange={ ( newValue ) =>
									handleChange(
										newValue,
										'data_layer_google_tag_manager_server_to_server_purchase_event'
									)
								}
								help={ __(
									'Enable to trigger purchase event directly via server side and stop via client web',
									'datalayer-for-ecommerce-free'
								) }
							/>
							<SelectControl
								__next40pxDefaultSize
								__nextHasNoMarginBottom
								disabled
								label={ __(
									'Purchase Event Status',
									'datalayer-for-ecommerce-free'
								) }
								value={
									fields.data_layer_google_tag_manager_server_to_server_status_purchase_event
								}
								selected={
									fields.data_layer_google_tag_manager_server_to_server_status_purchase_event
								}
								onChange={ ( newValue ) =>
									handleChange(
										newValue,
										'data_layer_google_tag_manager_server_to_server_status_purchase_event'
									)
								}
								options={ statusOrder }
								help={ __(
									'Select which order status the purchase event should be triggered on',
									'datalayer-for-ecommerce-free'
								) }
								className="components-base-control-bottom-minus-active"
							/>
							<ToggleControl
								__nextHasNoMarginBottom
								disabled
								label={ __(
									'Order Pay Event',
									'datalayer-for-ecommerce-free'
								) }
								checked={
									fields.data_layer_google_tag_manager_server_to_server_order_pay_event
								}
								onChange={ ( newValue ) =>
									handleChange(
										newValue,
										'data_layer_google_tag_manager_server_to_server_order_pay_event'
									)
								}
								help={ __(
									'Enable to trigger order_pay event directly via server side',
									'datalayer-for-ecommerce-free'
								) }
							/>
							<SelectControl
								__next40pxDefaultSize
								__nextHasNoMarginBottom
								disabled
								label={ __(
									'Order Pay Status',
									'datalayer-for-ecommerce-free'
								) }
								value={
									fields.data_layer_google_tag_manager_server_to_server_status_order_pay_event
								}
								selected={
									fields.data_layer_google_tag_manager_server_to_server_status_order_pay_event
								}
								onChange={ ( newValue ) =>
									handleChange(
										newValue,
										'data_layer_google_tag_manager_server_to_server_status_order_pay_event'
									)
								}
								options={ statusOrder }
								help={ __(
									'Select which order status the order pay event should be triggered on',
									'datalayer-for-ecommerce-free'
								) }
								className="components-base-control-bottom-minus-active"
							/>
							<ToggleControl
								__nextHasNoMarginBottom
								disabled
								label={ __(
									'Order Refund Event',
									'datalayer-for-ecommerce-free'
								) }
								checked={
									fields.data_layer_google_tag_manager_server_to_server_refund_event
								}
								onChange={ ( newValue ) =>
									handleChange(
										newValue,
										'data_layer_google_tag_manager_server_to_server_refund_event'
									)
								}
								help={ __(
									'Enable to trigger refund event directly via server side',
									'datalayer-for-ecommerce-free'
								) }
							/>
							<div className="form-buttons">
								<Button
									onClick={ handleSave }
									variant="primary"
									disabled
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
					</div>
				</>
			) }
		</div>
	);
};
export default PageFormServerToServer;
