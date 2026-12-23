/**
 * External dependencies
 */
import { useCallback, useEffect, useState } from '@wordpress/element';
import { useDispatch, useSelect } from '@wordpress/data';
import {
	Button,
	ToggleControl,
	Tip,
	Spinner,
	ExternalLink,
} from '@wordpress/components';
import { store as noticesStore } from '@wordpress/notices';
import { SectionHeader } from '@woocommerce/components';
import { __ } from '@wordpress/i18n';

const PageFormConsentMode = () => {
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
		data_layer_google_tag_manager_consent_mode_default: '',
		data_layer_google_tag_manager_consent_mode_default_ad_storage: '',
		data_layer_google_tag_manager_consent_mode_default_ad_user_data: '',
		data_layer_google_tag_manager_consent_mode_default_ad_personalization:
			'',
		data_layer_google_tag_manager_consent_mode_default_analytics_storage:
			'',
		data_layer_google_tag_manager_consent_mode_default_functionality_storage:
			'',
		data_layer_google_tag_manager_consent_mode_default_personalization_storage:
			'',
		data_layer_google_tag_manager_consent_mode_default_security_storage: '',
		data_layer_google_tag_manager_consent_mode_regulated_regions_enabled: '',
		data_layer_google_tag_manager_consent_mode_url_passthrough: '',
		data_layer_google_tag_manager_consent_mode_ads_data_redaction: '',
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
					data_layer_google_tag_manager_consent_mode_default:
					fields.data_layer_google_tag_manager_consent_mode_default,
					data_layer_google_tag_manager_consent_mode_default_ad_storage:
					fields.data_layer_google_tag_manager_consent_mode_default_ad_storage,
					data_layer_google_tag_manager_consent_mode_default_ad_user_data:
					fields.data_layer_google_tag_manager_consent_mode_default_ad_user_data,
					data_layer_google_tag_manager_consent_mode_default_ad_personalization:
					fields.data_layer_google_tag_manager_consent_mode_default_ad_personalization,
					data_layer_google_tag_manager_consent_mode_default_analytics_storage:
					fields.data_layer_google_tag_manager_consent_mode_default_analytics_storage,
					data_layer_google_tag_manager_consent_mode_default_functionality_storage:
					fields.data_layer_google_tag_manager_consent_mode_default_functionality_storage,
					data_layer_google_tag_manager_consent_mode_default_personalization_storage:
					fields.data_layer_google_tag_manager_consent_mode_default_personalization_storage,
					data_layer_google_tag_manager_consent_mode_default_security_storage:
					fields.data_layer_google_tag_manager_consent_mode_default_security_storage,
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
				'Enable to trigger for all parameters consent to denied. ',
				'datalayer-for-ecommerce-free'
			) }
			<ExternalLink href="https://developers.google.com/tag-platform/security/guides/consent?consentmode=advanced#default-consent">
				{ __( 'Read more', 'datalayer-for-ecommerce-free' ) }
			</ExternalLink>
		</>
	);

	const dataLayerGoogleConsentModeAdStorage = (
		<>
			{ __(
				'Enable to trigger ad_storage consent to granted',
				'datalayer-for-ecommerce-free'
			) }
		</>
	);

	const dataLayerGoogleConsentModeAdUserData = (
		<>
			{ __(
				'Enable to trigger ad_user_data consent to granted',
				'datalayer-for-ecommerce-free'
			) }
		</>
	);

	const dataLayerGoogleConsentModeAdPersonalization = (
		<>
			{ __(
				'Enable to trigger ad_personalization consent to granted',
				'datalayer-for-ecommerce-free'
			) }
		</>
	);

	const dataLayerGoogleConsentModeAnalyticsStorage = (
		<>
			{ __(
				'Enable to trigger analytics_storage consent to granted',
				'datalayer-for-ecommerce-free'
			) }
		</>
	);

	const dataLayerGoogleConsentModeFunctionalityStorage = (
		<>
			{ __(
				'Enable to trigger functionality_storage consent to granted',
				'datalayer-for-ecommerce-free'
			) }
		</>
	);

	const dataLayerGoogleConsentModePersonalizationStorage = (
		<>
			{ __(
				'Enable to trigger personalization_storage consent to granted',
				'datalayer-for-ecommerce-free'
			) }
		</>
	);

	const dataLayerGoogleConsentModeSecurityStorage = (
		<>
			{ __(
				'Enable to trigger security_storage consent to granted',
				'datalayer-for-ecommerce-free'
			) }
		</>
	);

	const dataLayerGoogleConsentModeRegulatedRegions = (
		<>
			{ __(
				'Enable to restrict the defaults above to visitors in regions that require consent (EU, UK, Brazil), resolved automatically by Google. Leave disabled to apply them to every visitor worldwide.',
				'datalayer-for-ecommerce-free'
			) }{ ' ' }
			<ExternalLink href="https://developers.google.com/tag-platform/security/guides/consent?consentmode=advanced#region-specific-behavior">
				{ __( 'Read more', 'datalayer-for-ecommerce-free' ) }
			</ExternalLink>
		</>
	);

	const dataLayerGoogleConsentModeUrlPassthrough = (
		<>
			{ __(
				'Preserves Google Ads attribution (gclid/_gl) across pages via URL when ad_storage is denied, instead of relying on a cookie.',
				'datalayer-for-ecommerce-free'
			) }{ ' ' }
			<ExternalLink href="https://developers.google.com/tag-platform/security/guides/consent?consentmode=advanced#passthroughs">
				{ __( 'Read more', 'datalayer-for-ecommerce-free' ) }
			</ExternalLink>
		</>
	);

	const dataLayerGoogleConsentModeAdsDataRedaction = (
		<>
			{ __(
				'Redacts ad click identifiers from requests sent to Google Ads when ad_storage is denied.',
				'datalayer-for-ecommerce-free'
			) }{ ' ' }
			<ExternalLink href="https://developers.google.com/tag-platform/security/guides/consent?consentmode=advanced#redact_ads_data">
				{ __( 'Read more', 'datalayer-for-ecommerce-free' ) }
			</ExternalLink>
		</>
	);

	const isFirstToggleChecked =
		fields.data_layer_google_tag_manager_consent_mode_default;

	return (
		<div className="my-gutenberg-form">
			<SectionHeader
				title={ __(
					'Google Tag Manager Consent Mode',
					'datalayer-for-ecommerce-free'
				) }
			/>
			<div className="form-legend">
				<Tip>
					{ __(
						'Use this feature to trigger DEFAULT consent before the GTM declaration.',
						'datalayer-for-ecommerce-free'
					) }
					{ '\n' }
					{ __(
						'This feature does not replace the use of a consent tool. If the consent tool already triggers a DEFAULT consent, you do not need to use this feature.',
						'datalayer-for-ecommerce-free'
					) }{ ' ' }
					<ExternalLink href="https://woocommerce.com/document/datalayer-for-ecommerce-free/#consent-mode">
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
								<ExternalLink href="https://woocommerce.com/products/datalayer-for-woocommerce/" className='link-premium-function'>
									Unlock with Premium
								</ExternalLink>
							</span>
							<ToggleControl
								__nextHasNoMarginBottom
								disabled
								label={ __(
									'Google Consent Mode',
									'datalayer-for-ecommerce-free'
								) }
								checked={
									fields.data_layer_google_tag_manager_consent_mode_default
								}
								onChange={ ( newValue ) =>
									handleChange(
										newValue,
										'data_layer_google_tag_manager_consent_mode_default'
									)
								}
								help={ dataLayerGoogleConsentMode }
							/>
							<ToggleControl
								__nextHasNoMarginBottom
								disabled
								label={ __(
									'Ad Storage',
									'datalayer-for-ecommerce-free'
								) }
								checked={
									fields.data_layer_google_tag_manager_consent_mode_default_ad_storage
								}
								onChange={ ( newValue ) =>
									handleChange(
										newValue,
										'data_layer_google_tag_manager_consent_mode_default_ad_storage'
									)
								}
								help={ dataLayerGoogleConsentModeAdStorage }
							/>
							<ToggleControl
								__nextHasNoMarginBottom
								disabled
								label={ __(
									'Ad User Data',
									'datalayer-for-ecommerce-free'
								) }
								checked={
									fields.data_layer_google_tag_manager_consent_mode_default_ad_user_data
								}
								onChange={ ( newValue ) =>
									handleChange(
										newValue,
										'data_layer_google_tag_manager_consent_mode_default_ad_user_data'
									)
								}
								help={ dataLayerGoogleConsentModeAdUserData }
							/>
							<ToggleControl
								__nextHasNoMarginBottom
								disabled
								label={ __(
									'Ad Personalization',
									'datalayer-for-ecommerce-free'
								) }
								checked={
									fields.data_layer_google_tag_manager_consent_mode_default_ad_personalization
								}
								onChange={ ( newValue ) =>
									handleChange(
										newValue,
										'data_layer_google_tag_manager_consent_mode_default_ad_personalization'
									)
								}
								help={ dataLayerGoogleConsentModeAdPersonalization }
							/>
							<ToggleControl
								__nextHasNoMarginBottom
								disabled
								label={ __(
									'Analytics Storage',
									'datalayer-for-ecommerce-free'
								) }
								checked={
									fields.data_layer_google_tag_manager_consent_mode_default_analytics_storage
								}
								onChange={ ( newValue ) =>
									handleChange(
										newValue,
										'data_layer_google_tag_manager_consent_mode_default_analytics_storage'
									)
								}
								help={ dataLayerGoogleConsentModeAnalyticsStorage }
							/>
							<ToggleControl
								__nextHasNoMarginBottom
								disabled
								label={ __(
									'Functionality Storage',
									'datalayer-for-ecommerce-free'
								) }
								checked={
									fields.data_layer_google_tag_manager_consent_mode_default_functionality_storage
								}
								onChange={ ( newValue ) =>
									handleChange(
										newValue,
										'data_layer_google_tag_manager_consent_mode_default_functionality_storage'
									)
								}
								help={ dataLayerGoogleConsentModeFunctionalityStorage }
							/>
							<ToggleControl
								__nextHasNoMarginBottom
								disabled
								label={ __(
									'Personalization Storage',
									'datalayer-for-ecommerce-free'
								) }
								checked={
									fields.data_layer_google_tag_manager_consent_mode_default_personalization_storage
								}
								onChange={ ( newValue ) =>
									handleChange(
										newValue,
										'data_layer_google_tag_manager_consent_mode_default_personalization_storage'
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
									'Security Storage',
									'datalayer-for-ecommerce-free'
								) }
								checked={
									fields.data_layer_google_tag_manager_consent_mode_default_security_storage
								}
								onChange={ ( newValue ) =>
									handleChange(
										newValue,
										'data_layer_google_tag_manager_consent_mode_default_security_storage'
									)
								}
								help={ dataLayerGoogleConsentModeSecurityStorage }
							/>
							<SectionHeader
								title={ __(
									'Regulated Regions',
									'datalayer-for-ecommerce-free'
								) }
							/>
							<ToggleControl
								__nextHasNoMarginBottom
								disabled
								label={ __(
									'Regulated Regions',
									'datalayer-for-ecommerce-free'
								) }
								checked={
									fields.data_layer_google_tag_manager_consent_mode_regulated_regions_enabled
								}
								onChange={ ( newValue ) =>
									handleChange(
										newValue,
										'data_layer_google_tag_manager_consent_mode_regulated_regions_enabled'
									)
								}
								help={ dataLayerGoogleConsentModeRegulatedRegions }
							/>
							<SectionHeader
								title={ __(
									'Additional Consent Signals',
									'datalayer-for-ecommerce-free'
								) }
							/>
							<ToggleControl
								__nextHasNoMarginBottom
								disabled
								label={ __(
									'URL Passthrough',
									'datalayer-for-ecommerce-free'
								) }
								checked={
									fields.data_layer_google_tag_manager_consent_mode_url_passthrough
								}
								onChange={ ( newValue ) =>
									handleChange(
										newValue,
										'data_layer_google_tag_manager_consent_mode_url_passthrough'
									)
								}
								help={ dataLayerGoogleConsentModeUrlPassthrough }
							/>
							<ToggleControl
								__nextHasNoMarginBottom
								disabled
								label={ __(
									'Ads Data Redaction',
									'datalayer-for-ecommerce-free'
								) }
								checked={
									fields.data_layer_google_tag_manager_consent_mode_ads_data_redaction
								}
								onChange={ ( newValue ) =>
									handleChange(
										newValue,
										'data_layer_google_tag_manager_consent_mode_ads_data_redaction'
									)
								}
								help={ dataLayerGoogleConsentModeAdsDataRedaction }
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
export default PageFormConsentMode;
