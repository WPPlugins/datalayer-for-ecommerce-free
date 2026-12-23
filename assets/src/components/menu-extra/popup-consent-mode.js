/**
 * External dependencies
 */
import { useCallback, useEffect, useState } from '@wordpress/element';
import { useDispatch, useSelect } from '@wordpress/data';
import {
	Button,
	ToggleControl,
	TextControl,
	Spinner,
	ExternalLink,
	SelectControl,
	ColorPicker,
} from '@wordpress/components';
import { store as noticesStore } from '@wordpress/notices';
import { SectionHeader } from '@woocommerce/components';
import { __ } from '@wordpress/i18n';

const PagePopupConsentMode = () => {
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
		data_layer_google_tag_manager_consent_mode_popup: '',
		data_layer_google_tag_manager_consent_mode_popup_active_ad_storage: '',
		data_layer_google_tag_manager_consent_mode_popup_active_ad_user_data:
			'',
		data_layer_google_tag_manager_consent_mode_popup_active_ad_personalization:
			'',
		data_layer_google_tag_manager_consent_mode_popup_active_analytics_storage:
			'',
		data_layer_google_tag_manager_consent_mode_popup_active_functionality_storage:
			'',
		data_layer_google_tag_manager_consent_mode_popup_active_personalization_storage:
			'',
		data_layer_google_tag_manager_consent_mode_popup_active_security_storage:
			'',
		data_layer_google_tag_manager_consent_mode_popup_active_default_ad_storage:
			'',
		data_layer_google_tag_manager_consent_mode_popup_active_default_ad_user_data:
			'',
		data_layer_google_tag_manager_consent_mode_popup_active_default_ad_personalization:
			'',
		data_layer_google_tag_manager_consent_mode_popup_active_default_analytics_storage:
			'',
		data_layer_google_tag_manager_consent_mode_popup_active_default_functionality_storage:
			'',
		data_layer_google_tag_manager_consent_mode_popup_active_default_personalization_storage:
			'',
		data_layer_google_tag_manager_consent_mode_popup_active_default_security_storage:
			'',
		data_layer_google_tag_manager_consent_mode_popup_text_ad_storage: '',
		data_layer_google_tag_manager_consent_mode_popup_text_ad_user_data: '',
		data_layer_google_tag_manager_consent_mode_popup_text_ad_personalization:
			'',
		data_layer_google_tag_manager_consent_mode_popup_text_analytics_storage:
			'',
		data_layer_google_tag_manager_consent_mode_popup_text_functionality_storage:
			'',
		data_layer_google_tag_manager_consent_mode_popup_text_personalization_storage:
			'',
		data_layer_google_tag_manager_consent_mode_popup_text_security_storage:
			'',
		data_layer_google_tag_manager_consent_mode_popup_style: '',
		data_layer_google_tag_manager_consent_mode_lean_cmp_enabled: false,
		data_layer_google_tag_manager_consent_mode_cookie_blocking_custom_analytics:
			'',
		data_layer_google_tag_manager_consent_mode_cookie_blocking_custom_marketing:
			'',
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
					data_layer_google_tag_manager_consent_mode_popup:
					fields.data_layer_google_tag_manager_consent_mode_popup,
					data_layer_google_tag_manager_consent_mode_popup_active_ad_storage:
					fields.data_layer_google_tag_manager_consent_mode_popup_active_ad_storage,
					data_layer_google_tag_manager_consent_mode_popup_active_ad_user_data:
					fields.data_layer_google_tag_manager_consent_mode_popup_active_ad_user_data,
					data_layer_google_tag_manager_consent_mode_popup_active_ad_personalization:
					fields.data_layer_google_tag_manager_consent_mode_popup_active_ad_personalization,
					data_layer_google_tag_manager_consent_mode_popup_active_analytics_storage:
					fields.data_layer_google_tag_manager_consent_mode_popup_active_analytics_storage,
					data_layer_google_tag_manager_consent_mode_popup_active_functionality_storage:
					fields.data_layer_google_tag_manager_consent_mode_popup_active_functionality_storage,
					data_layer_google_tag_manager_consent_mode_popup_active_personalization_storage:
					fields.data_layer_google_tag_manager_consent_mode_popup_active_personalization_storage,
					data_layer_google_tag_manager_consent_mode_popup_active_security_storage:
					fields.data_layer_google_tag_manager_consent_mode_popup_active_security_storage,
					data_layer_google_tag_manager_consent_mode_popup_active_default_ad_storage:
					fields.data_layer_google_tag_manager_consent_mode_popup_active_default_ad_storage,
					data_layer_google_tag_manager_consent_mode_popup_active_default_ad_user_data:
					fields.data_layer_google_tag_manager_consent_mode_popup_active_default_ad_user_data,
					data_layer_google_tag_manager_consent_mode_popup_active_default_ad_personalization:
					fields.data_layer_google_tag_manager_consent_mode_popup_active_default_ad_personalization,
					data_layer_google_tag_manager_consent_mode_popup_active_default_analytics_storage:
					fields.data_layer_google_tag_manager_consent_mode_popup_active_default_analytics_storage,
					data_layer_google_tag_manager_consent_mode_popup_active_default_functionality_storage:
					fields.data_layer_google_tag_manager_consent_mode_popup_active_default_functionality_storage,
					data_layer_google_tag_manager_consent_mode_popup_active_default_personalization_storage:
					fields.data_layer_google_tag_manager_consent_mode_popup_active_default_personalization_storage,
					data_layer_google_tag_manager_consent_mode_popup_active_default_security_storage:
					fields.data_layer_google_tag_manager_consent_mode_popup_active_default_security_storage,
					data_layer_google_tag_manager_consent_mode_popup_text_ad_storage:
					fields.data_layer_google_tag_manager_consent_mode_popup_text_ad_storage,
					data_layer_google_tag_manager_consent_mode_popup_text_ad_user_data:
					fields.data_layer_google_tag_manager_consent_mode_popup_text_ad_user_data,
					data_layer_google_tag_manager_consent_mode_popup_text_ad_personalization:
					fields.data_layer_google_tag_manager_consent_mode_popup_text_ad_personalization,
					data_layer_google_tag_manager_consent_mode_popup_text_analytics_storage:
					fields.data_layer_google_tag_manager_consent_mode_popup_text_analytics_storage,
					data_layer_google_tag_manager_consent_mode_popup_text_functionality_storage:
					fields.data_layer_google_tag_manager_consent_mode_popup_text_functionality_storage,
					data_layer_google_tag_manager_consent_mode_popup_text_personalization_storage:
					fields.data_layer_google_tag_manager_consent_mode_popup_text_personalization_storage,
					data_layer_google_tag_manager_consent_mode_popup_text_security_storage:
					fields.data_layer_google_tag_manager_consent_mode_popup_text_security_storage,
					data_layer_google_tag_manager_consent_mode_popup_style:
					fields.data_layer_google_tag_manager_consent_mode_popup_style,
					data_layer_google_tag_manager_consent_mode_lean_cmp_enabled:
					fields.data_layer_google_tag_manager_consent_mode_lean_cmp_enabled,
					data_layer_google_tag_manager_consent_mode_cookie_blocking_custom_analytics:
					fields.data_layer_google_tag_manager_consent_mode_cookie_blocking_custom_analytics,
					data_layer_google_tag_manager_consent_mode_cookie_blocking_custom_marketing:
					fields.data_layer_google_tag_manager_consent_mode_cookie_blocking_custom_marketing,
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

	const dataLayerGoogleConsentMode = (
		<>
			{ __(
				'Enable to trigger Popup Consent Mode. ',
				'datalayer-for-ecommerce-free'
			) }
			<ExternalLink href="https://support.google.com/tagmanager/answer/10718549">
				{ __( 'Read more', 'datalayer-for-ecommerce-free' ) }
			</ExternalLink>
		</>
	);

	const dataLayerGoogleConsentModeAdStorage = (
		<>
			{ __(
				'Enable to trigger ad_storage consent option',
				'datalayer-for-ecommerce-free'
			) }
		</>
	);

	const dataLayerGoogleConsentModeAdUserData = (
		<>
			{ __(
				'Enable to trigger ad_user_data consent option',
				'datalayer-for-ecommerce-free'
			) }
		</>
	);

	const dataLayerGoogleConsentModeAdPersonalization = (
		<>
			{ __(
				'Enable to trigger ad_personalization consent option',
				'datalayer-for-ecommerce-free'
			) }
		</>
	);

	const dataLayerGoogleConsentModeAnalyticsStorage = (
		<>
			{ __(
				'Enable to trigger analytics_storage consent option',
				'datalayer-for-ecommerce-free'
			) }
		</>
	);

	const dataLayerGoogleConsentModeFunctionalityStorage = (
		<>
			{ __(
				'Enable to trigger functionality_storage consent option',
				'datalayer-for-ecommerce-free'
			) }
		</>
	);

	const dataLayerGoogleConsentModePersonalizationStorage = (
		<>
			{ __(
				'Enable to trigger personalization_storage consent option',
				'datalayer-for-ecommerce-free'
			) }
		</>
	);

	const dataLayerGoogleConsentModeSecurityStorage = (
		<>
			{ __(
				'Enable to trigger security_storage consent option',
				'datalayer-for-ecommerce-free'
			) }
		</>
	);

	return (
		<div className="my-gutenberg-form">
			<SectionHeader
				title={ __(
					'Popup Consent Mode',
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
						<ToggleControl
							__nextHasNoMarginBottom
							disabled
							label={ __(
								'Popup Consent Mode',
								'datalayer-for-ecommerce-free'
							) }
							checked={
								fields.data_layer_google_tag_manager_consent_mode_popup
							}
							onChange={ ( newValue ) =>
								handleChange(
									newValue,
									'data_layer_google_tag_manager_consent_mode_popup'
								)
							}
							help={ dataLayerGoogleConsentMode }
						/>
						<div className="form-subtitle">
							{ __( 'Consent Types', 'datalayer-for-ecommerce-free' ) }
						</div>
						<ToggleControl
							__nextHasNoMarginBottom
							disabled
							label={ __(
								'Ad Storage',
								'datalayer-for-ecommerce-free'
							) }
							checked={
								fields.data_layer_google_tag_manager_consent_mode_popup_active_ad_storage
							}
							onChange={ ( newValue ) =>
								handleChange(
									newValue,
									'data_layer_google_tag_manager_consent_mode_popup_active_ad_storage'
								)
							}
							help={ dataLayerGoogleConsentModeAdStorage }
						/>
						<ToggleControl
							__nextHasNoMarginBottom
							disabled
							label={ __(
								'Active Default',
								'datalayer-for-ecommerce-free'
							) }
							checked={
								fields.data_layer_google_tag_manager_consent_mode_popup_active_default_ad_storage
							}
							onChange={ ( newValue ) =>
								handleChange(
									newValue,
									'data_layer_google_tag_manager_consent_mode_popup_active_default_ad_storage'
								)
							}
							className="components-base-control-bottom-minus-active"
						/>
						<TextControl
							__next40pxDefaultSize
							__nextHasNoMarginBottom
							disabled
							label={ __(
								'Ad Storage Text Description',
								'datalayer-for-ecommerce-free'
							) }
							value={
								fields.data_layer_google_tag_manager_consent_mode_popup_text_ad_storage
							}
							onChange={ ( newValue ) =>
								handleChange(
									newValue,
									'data_layer_google_tag_manager_consent_mode_popup_text_ad_storage'
								)
							}
							help={ __(
								'Example: Enables storage (such as cookies) related to advertising',
								'datalayer-for-ecommerce-free'
							) }
							className="components-base-control-bottom-minus"
						/>
						<ToggleControl
							__nextHasNoMarginBottom
							disabled
							label={ __(
								'Ad User Data',
								'datalayer-for-ecommerce-free'
							) }
							checked={
								fields.data_layer_google_tag_manager_consent_mode_popup_active_ad_user_data
							}
							onChange={ ( newValue ) =>
								handleChange(
									newValue,
									'data_layer_google_tag_manager_consent_mode_popup_active_ad_user_data'
								)
							}
							help={ dataLayerGoogleConsentModeAdUserData }
						/>
						<ToggleControl
							__nextHasNoMarginBottom
							disabled
							label={ __(
								'Active Default',
								'datalayer-for-ecommerce-free'
							) }
							checked={
								fields.data_layer_google_tag_manager_consent_mode_popup_active_default_ad_user_data
							}
							onChange={ ( newValue ) =>
								handleChange(
									newValue,
									'data_layer_google_tag_manager_consent_mode_popup_active_default_ad_user_data'
								)
							}
							className="components-base-control-bottom-minus-active"
						/>
						<TextControl
							__next40pxDefaultSize
							__nextHasNoMarginBottom
							disabled
							label={ __(
								'Ad User Data Text Description',
								'datalayer-for-ecommerce-free'
							) }
							value={
								fields.data_layer_google_tag_manager_consent_mode_popup_text_ad_user_data
							}
							onChange={ ( newValue ) =>
								handleChange(
									newValue,
									'data_layer_google_tag_manager_consent_mode_popup_text_ad_user_data'
								)
							}
							help={ __(
								'Example: Sets consent for sending user data related to advertising to Google',
								'datalayer-for-ecommerce-free'
							) }
							className="components-base-control-bottom-minus"
						/>
						<ToggleControl
							__nextHasNoMarginBottom
							disabled
							label={ __(
								'Ad Personalization',
								'datalayer-for-ecommerce-free'
							) }
							checked={
								fields.data_layer_google_tag_manager_consent_mode_popup_active_ad_personalization
							}
							onChange={ ( newValue ) =>
								handleChange(
									newValue,
									'data_layer_google_tag_manager_consent_mode_popup_active_ad_personalization'
								)
							}
							help={ dataLayerGoogleConsentModeAdPersonalization }
						/>
						<ToggleControl
							__nextHasNoMarginBottom
							disabled
							label={ __(
								'Active Default',
								'datalayer-for-ecommerce-free'
							) }
							checked={
								fields.data_layer_google_tag_manager_consent_mode_popup_active_default_ad_personalization
							}
							onChange={ ( newValue ) =>
								handleChange(
									newValue,
									'data_layer_google_tag_manager_consent_mode_popup_active_default_ad_personalization'
								)
							}
							className="components-base-control-bottom-minus-active"
						/>
						<TextControl
							__next40pxDefaultSize
							__nextHasNoMarginBottom
							disabled
							label={ __(
								'Ad Personalization Text Description',
								'datalayer-for-ecommerce-free'
							) }
							value={
								fields.data_layer_google_tag_manager_consent_mode_popup_text_ad_personalization
							}
							onChange={ ( newValue ) =>
								handleChange(
									newValue,
									'data_layer_google_tag_manager_consent_mode_popup_text_ad_personalization'
								)
							}
							help={ __(
								'Example: Sets consent for personalized advertising',
								'datalayer-for-ecommerce-free'
							) }
							className="components-base-control-bottom-minus"
						/>
						<ToggleControl
							__nextHasNoMarginBottom
							disabled
							label={ __(
								'Analytics Storage',
								'datalayer-for-ecommerce-free'
							) }
							checked={
								fields.data_layer_google_tag_manager_consent_mode_popup_active_analytics_storage
							}
							onChange={ ( newValue ) =>
								handleChange(
									newValue,
									'data_layer_google_tag_manager_consent_mode_popup_active_analytics_storage'
								)
							}
							help={ dataLayerGoogleConsentModeAnalyticsStorage }
						/>
						<ToggleControl
							__nextHasNoMarginBottom
							disabled
							label={ __(
								'Active Default',
								'datalayer-for-ecommerce-free'
							) }
							checked={
								fields.data_layer_google_tag_manager_consent_mode_popup_active_default_analytics_storage
							}
							onChange={ ( newValue ) =>
								handleChange(
									newValue,
									'data_layer_google_tag_manager_consent_mode_popup_active_default_analytics_storage'
								)
							}
							className="components-base-control-bottom-minus-active"
						/>
						<TextControl
							__next40pxDefaultSize
							__nextHasNoMarginBottom
							disabled
							label={ __(
								'Analytics Storage Text Description',
								'datalayer-for-ecommerce-free'
							) }
							value={
								fields.data_layer_google_tag_manager_consent_mode_popup_text_analytics_storage
							}
							onChange={ ( newValue ) =>
								handleChange(
									newValue,
									'data_layer_google_tag_manager_consent_mode_popup_text_analytics_storage'
								)
							}
							help={ __(
								'Example: Enables storage (such as cookies) related to analytics e.g. visit duration',
								'datalayer-for-ecommerce-free'
							) }
							className="components-base-control-bottom-minus"
						/>
						<ToggleControl
							__nextHasNoMarginBottom
							disabled
							label={ __(
								'Functionality Storage',
								'datalayer-for-ecommerce-free'
							) }
							checked={
								fields.data_layer_google_tag_manager_consent_mode_popup_active_functionality_storage
							}
							onChange={ ( newValue ) =>
								handleChange(
									newValue,
									'data_layer_google_tag_manager_consent_mode_popup_active_functionality_storage'
								)
							}
							help={ dataLayerGoogleConsentModeFunctionalityStorage }
						/>
						<ToggleControl
							__nextHasNoMarginBottom
							disabled
							label={ __(
								'Active Default',
								'datalayer-for-ecommerce-free'
							) }
							checked={
								fields.data_layer_google_tag_manager_consent_mode_popup_active_default_functionality_storage
							}
							onChange={ ( newValue ) =>
								handleChange(
									newValue,
									'data_layer_google_tag_manager_consent_mode_popup_active_default_functionality_storage'
								)
							}
							className="components-base-control-bottom-minus-active"
						/>
						<TextControl
							__next40pxDefaultSize
							__nextHasNoMarginBottom
							disabled
							label={ __(
								'Functionality Storage Text Description',
								'datalayer-for-ecommerce-free'
							) }
							value={
								fields.data_layer_google_tag_manager_consent_mode_popup_text_functionality_storage
							}
							onChange={ ( newValue ) =>
								handleChange(
									newValue,
									'data_layer_google_tag_manager_consent_mode_popup_text_functionality_storage'
								)
							}
							help={ __(
								'Example: Enables storage that supports the functionality of the website or app e.g. language settings',
								'datalayer-for-ecommerce-free'
							) }
							className="components-base-control-bottom-minus"
						/>
						<ToggleControl
							__nextHasNoMarginBottom
							disabled
							label={ __(
								'Personalization Storage',
								'datalayer-for-ecommerce-free'
							) }
							checked={
								fields.data_layer_google_tag_manager_consent_mode_popup_active_personalization_storage
							}
							onChange={ ( newValue ) =>
								handleChange(
									newValue,
									'data_layer_google_tag_manager_consent_mode_popup_active_personalization_storage'
								)
							}
							help={
								dataLayerGoogleConsentModePersonalizationStorage
							}
						/>
						<ToggleControl
							__nextHasNoMarginBottom
							disabled
							label={ __(
								'Active Default',
								'datalayer-for-ecommerce-free'
							) }
							checked={
								fields.data_layer_google_tag_manager_consent_mode_popup_active_default_personalization_storage
							}
							onChange={ ( newValue ) =>
								handleChange(
									newValue,
									'data_layer_google_tag_manager_consent_mode_popup_active_default_personalization_storage'
								)
							}
							className="components-base-control-bottom-minus-active"
						/>
						<TextControl
							__next40pxDefaultSize
							__nextHasNoMarginBottom
							disabled
							label={ __(
								'Personalization Storage Text Description',
								'datalayer-for-ecommerce-free'
							) }
							value={
								fields.data_layer_google_tag_manager_consent_mode_popup_text_personalization_storage
							}
							onChange={ ( newValue ) =>
								handleChange(
									newValue,
									'data_layer_google_tag_manager_consent_mode_popup_text_personalization_storage'
								)
							}
							help={ __(
								'Example: Enables storage related to personalization e.g. video recommendations',
								'datalayer-for-ecommerce-free'
							) }
							className="components-base-control-bottom-minus"
						/>
						<ToggleControl
							__nextHasNoMarginBottom
							disabled
							label={ __(
								'Security Storage',
								'datalayer-for-ecommerce-free'
							) }
							checked={
								fields.data_layer_google_tag_manager_consent_mode_popup_active_security_storage
							}
							onChange={ ( newValue ) =>
								handleChange(
									newValue,
									'data_layer_google_tag_manager_consent_mode_popup_active_security_storage'
								)
							}
							help={ dataLayerGoogleConsentModeSecurityStorage }
						/>
						<ToggleControl
							__nextHasNoMarginBottom
							disabled
							label={ __(
								'Active Default',
								'datalayer-for-ecommerce-free'
							) }
							checked={
								fields.data_layer_google_tag_manager_consent_mode_popup_active_default_security_storage
							}
							onChange={ ( newValue ) =>
								handleChange(
									newValue,
									'data_layer_google_tag_manager_consent_mode_popup_active_default_security_storage'
								)
							}
							className="components-base-control-bottom-minus-active"
						/>
						<TextControl
							__next40pxDefaultSize
							__nextHasNoMarginBottom
							disabled
							label={ __(
								'Security Storage Text Description',
								'datalayer-for-ecommerce-free'
							) }
							value={
								fields.data_layer_google_tag_manager_consent_mode_popup_text_security_storage
							}
							onChange={ ( newValue ) =>
								handleChange(
									newValue,
									'data_layer_google_tag_manager_consent_mode_popup_text_security_storage'
								)
							}
							help={ __(
								'Example: Enables storage related to security such as authentication functionality, fraud prevention, and other user protection',
								'datalayer-for-ecommerce-free'
							) }
							className="components-base-control-bottom-minus"
						/>
						<div className="form-subtitle">
							{ __( 'Popup Style', 'datalayer-for-ecommerce-free' ) }
						</div>
						<SelectControl
							__next40pxDefaultSize
							__nextHasNoMarginBottom
							disabled
							label={ __( 'Style', 'datalayer-for-ecommerce-free' ) }
							value={
								fields.data_layer_google_tag_manager_consent_mode_popup_style
							}
							options={ [
								{ label: 'BOTTOM', value: 'BOTTOM' },
								{ label: 'FLOAT LEFT', value: 'FLOAT LEFT' },
								{ label: 'FLOAT RIGHT', value: 'FLOAT RIGHT' },
								{ label: 'CENTER', value: 'CENTER' },
							] }
							onChange={ ( newValue ) =>
								handleChange(
									newValue,
									'data_layer_google_tag_manager_consent_mode_popup_style'
								)
							}
							help={ __(
								'Select popup style',
								'datalayer-for-ecommerce-free'
							) }
						/>
						<div className="form-subtitle">
							{ __(
								'Cookie Blocking',
								'datalayer-for-ecommerce-free'
							) }
						</div>
						<ToggleControl
							__nextHasNoMarginBottom
							disabled
							label={ __(
								'Enable Cookie Blocking (Lean CMP)',
								'datalayer-for-ecommerce-free'
							) }
							checked={
								fields.data_layer_google_tag_manager_consent_mode_lean_cmp_enabled
							}
							onChange={ ( newValue ) =>
								handleChange(
									newValue,
									'data_layer_google_tag_manager_consent_mode_lean_cmp_enabled'
								)
							}
							help={ __(
								'When enabled, tracking cookies are deleted based on the consent choices configured above. GTM continues to load normally to preserve Google cookieless pings.',
								'datalayer-for-ecommerce-free'
							) }
						/>
						<div className="form-description datalayer-cookie-blocking-built-in">
							<strong>
								{ __(
									'Built-in cookies (automatically managed):',
									'datalayer-for-ecommerce-free'
								) }
							</strong>
							<ul style={ { marginTop: '8px' } }>
								<li>
									<strong>
										{ __(
											'Analytics:',
											'datalayer-for-ecommerce-free'
										) }
									</strong>{ ' ' }
									_ga, _ga_*, _gid, _gat
								</li>
								<li>
									<strong>
										{ __(
											'Marketing:',
											'datalayer-for-ecommerce-free'
										) }
									</strong>{ ' ' }
									_fbp, _fbc, _ttp, ttclid, _gcl_au,
									_gcl_aw, _gcl_ag, _gcl_gb, dlwc_guest_user
								</li>
							</ul>
						</div>
						<TextControl
							__next40pxDefaultSize
							__nextHasNoMarginBottom
							disabled
							label={ __(
								'Custom Analytics Cookies',
								'datalayer-for-ecommerce-free'
							) }
							value={
								fields.data_layer_google_tag_manager_consent_mode_cookie_blocking_custom_analytics
							}
							onChange={ ( newValue ) =>
								handleChange(
									newValue,
									'data_layer_google_tag_manager_consent_mode_cookie_blocking_custom_analytics'
								)
							}
							help={ __(
								'Comma-separated list of additional analytics cookie names to delete on denial. Use * as wildcard suffix (e.g. _pk_*).',
								'datalayer-for-ecommerce-free'
							) }
						/>
						<TextControl
							__next40pxDefaultSize
							__nextHasNoMarginBottom
							disabled
							label={ __(
								'Custom Marketing Cookies',
								'datalayer-for-ecommerce-free'
							) }
							value={
								fields.data_layer_google_tag_manager_consent_mode_cookie_blocking_custom_marketing
							}
							onChange={ ( newValue ) =>
								handleChange(
									newValue,
									'data_layer_google_tag_manager_consent_mode_cookie_blocking_custom_marketing'
								)
							}
							help={ __(
								'Comma-separated list of additional marketing cookie names to delete on denial. Use * as wildcard suffix.',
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
export default PagePopupConsentMode;
