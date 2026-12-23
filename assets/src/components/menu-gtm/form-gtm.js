/**
 * External dependencies
 */
import { useCallback, useEffect, useState } from '@wordpress/element';
import { useDispatch, useSelect } from '@wordpress/data';
import {
	Button,
	RadioControl,
	TextControl,
	Spinner,
	ExternalLink,
} from '@wordpress/components';
import { store as noticesStore } from '@wordpress/notices';
import { SectionHeader } from '@woocommerce/components';
import { __ } from '@wordpress/i18n';

const PageFormGtm = () => {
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
		tracking_google_tag_manager: '',
		data_layer_google_tag_manager_custom_domain_server_side: '',
		data_layer_google_tag_manager_custom_script_filename_server_side: '',
		data_layer_google_tag_manager_custom_environment_gtm_auth: '',
		data_layer_google_tag_manager_custom_environment_gtm_preview: '',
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
					tracking_google_tag_manager:
					fields.tracking_google_tag_manager
				},
				fieldsFromStore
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

	const trackingGoogleTagManagerHelpText = (
		<>
			{ __( 'Example: GTM-XXXXXX - ', 'datalayer-for-ecommerce-free' ) }
			<ExternalLink href="https://support.google.com/tagmanager/answer/6103696">
				{ __( 'Read more', 'datalayer-for-ecommerce-free' ) }
			</ExternalLink>
		</>
	);
	const dataLayerGoogleTagManagerCustomDomainServerSideHelpText = (
		<>
			{ __(
				'Example: https://DOMAIN-NAME.com - Send Google scripts gtm.js directly from your tagging server - ',
				'datalayer-for-ecommerce-free'
			) }
			<ExternalLink href="https://developers.google.com/tag-platform/tag-manager/server-side/send-data?hl=en#update_the_gtmjs_source_domain">
				{ __( 'Read more', 'datalayer-for-ecommerce-free' ) }
			</ExternalLink>
			{ '\n' }
			{ __(
				"Leave empty if you don't use GTM Server Side",
				'datalayer-for-ecommerce-free'
			) }
		</>
	);
	const dataLayerGoogleTagManagerCustomScriptFilenameServerSideHelpText = (
		<>
			{ __(
				'Example: filename.js - Enter a custom name for the file gtm.js',
				'datalayer-for-ecommerce-free'
			) }
			{ '\n' }
			{ __(
				'Only use for custom file loader in your GTM Server Side',
				'datalayer-for-ecommerce-free'
			) }
		</>
	);

	const dataLayerGoogleTagManagerCustomEnvironmentGtmAuthHelpText = (
		<>
			{ __(
				'Insert gtm_auth to use a custom environment - ',
				'datalayer-for-ecommerce-free'
			) }
			<ExternalLink href="https://support.google.com/tagmanager/answer/6311518?hl=en">
				{ __( 'Read more', 'datalayer-for-ecommerce-free' ) }
			</ExternalLink>
			{ '\n' }
			{ __(
				"Leave empty if you don't use GTM Custom Environment",
				'datalayer-for-ecommerce-free'
			) }
		</>
	);

	const dataLayerGoogleTagManagerCustomEnvironmentGtmPreviewHelpText = (
		<>
			{ __(
				'Insert gtm_preview to use a custom environment - ',
				'datalayer-for-ecommerce-free'
			) }
			<ExternalLink href="https://support.google.com/tagmanager/answer/6311518?hl=en">
				{ __( 'Read more', 'datalayer-for-ecommerce-free' ) }
			</ExternalLink>
			{ '\n' }
			{ __(
				"Leave empty if you don't use GTM Custom Environment",
				'datalayer-for-ecommerce-free'
			) }
		</>
	);

	return (
		<div className="my-gutenberg-form">
			<SectionHeader
				title={ __(
					'Google Tag Manager Settings',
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
					<TextControl
						__next40pxDefaultSize
						__nextHasNoMarginBottom
						label={ __(
							'Google Tag Manager ID',
							'datalayer-for-ecommerce-free'
						) }
						value={ fields.tracking_google_tag_manager }
						onChange={ ( newValue ) =>
							handleChange(
								newValue,
								'tracking_google_tag_manager'
							)
						}
						help={ trackingGoogleTagManagerHelpText }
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
							<RadioControl
								className="datalayer-form-radio"
								disabled
								label={ __(
									'GTM installation code',
									'datalayer-for-ecommerce-free'
								) }
								selected="google-tag"
								options={ [
									{
										label: __(
											'Current GTM code',
											'datalayer-for-ecommerce-free'
										),
										value: 'google-tag',
									},
									{
										label: __(
											'Classic GTM code',
											'datalayer-for-ecommerce-free'
										),
										value: 'classic',
									},
								] }
								onChange={ () => {} }
								help={ __(
									'The current code is what GTM shows today in Admin → Install Google Tag Manager: one <script>, no <noscript>. The classic code is the older one, with a <noscript> part after <body>. Both load the same container and track the same way.',
									'datalayer-for-ecommerce-free'
								) }
							/>
							<TextControl
								__next40pxDefaultSize
								__nextHasNoMarginBottom
								disabled
								label={ __(
									'Custom domain GTM Server Side',
									'datalayer-for-ecommerce-free'
								) }
								value={
									fields.data_layer_google_tag_manager_custom_domain_server_side
								}
								onChange={ ( newValue ) =>
									handleChange(
										newValue,
										'data_layer_google_tag_manager_custom_domain_server_side'
									)
								}
								help={
									dataLayerGoogleTagManagerCustomDomainServerSideHelpText
								}
							/>
							<TextControl
								__next40pxDefaultSize
								__nextHasNoMarginBottom
								disabled
								label={ __(
									'Custom script filename GTM Server Side',
									'datalayer-for-ecommerce-free'
								) }
								value={
									fields.data_layer_google_tag_manager_custom_script_filename_server_side
								}
								onChange={ ( newValue ) =>
									handleChange(
										newValue,
										'data_layer_google_tag_manager_custom_script_filename_server_side'
									)
								}
								help={
									dataLayerGoogleTagManagerCustomScriptFilenameServerSideHelpText
								}
							/>
							<TextControl
								__next40pxDefaultSize
								__nextHasNoMarginBottom
								disabled
								label={ __(
									'Custom Environment gtm_auth',
									'datalayer-for-ecommerce-free'
								) }
								value={
									fields.data_layer_google_tag_manager_custom_environment_gtm_auth
								}
								onChange={ ( newValue ) =>
									handleChange(
										newValue,
										'data_layer_google_tag_manager_custom_environment_gtm_auth'
									)
								}
								help={
									dataLayerGoogleTagManagerCustomEnvironmentGtmAuthHelpText
								}
							/>
							<TextControl
								__next40pxDefaultSize
								__nextHasNoMarginBottom
								disabled
								label={ __(
									'Custom Environment gtm_preview',
									'datalayer-for-ecommerce-free'
								) }
								value={
									fields.data_layer_google_tag_manager_custom_environment_gtm_preview
								}
								onChange={ ( newValue ) =>
									handleChange(
										newValue,
										'data_layer_google_tag_manager_custom_environment_gtm_preview'
									)
								}
								help={
									dataLayerGoogleTagManagerCustomEnvironmentGtmPreviewHelpText
								}
							/>
						</span>
					</div>
				</>
			) }
		</div>
	);
};
export default PageFormGtm;
