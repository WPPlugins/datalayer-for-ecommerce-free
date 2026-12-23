/**
 * External dependencies
 */
import { useCallback, useEffect, useState } from '@wordpress/element';
import { useDispatch, useSelect } from '@wordpress/data';
import {
	Button,
	SelectControl,
	ToggleControl,
	TextControl,
	Spinner,
	Tip,
	ExternalLink
} from '@wordpress/components';
import { store as noticesStore } from '@wordpress/notices';
import { SectionHeader } from '@woocommerce/components';
import { __, sprintf } from '@wordpress/i18n';
import { store as coreDataStore } from '@wordpress/core-data';

const EVENTS_RETENTION_DAYS = [ 30, 60, 90, 180, 365 ];

const PageFormAiSettings = () => {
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
		data_layer_google_tag_manager_ai_settings_activate: false,
		data_layer_google_tag_manager_ai_settings_insights_activate: false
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
			setFields( ( prev ) => ( {
				...prev,
				...fieldsFromStore,
			} ) );
		}
	}, [ fieldsFromStore ] );

	const handleSave = async () => {
		try {
			setIsSaving( true );
			await dispatch( 'shop-datalayer-for-ecommerce-free' ).saveSettings(
				{
					data_layer_google_tag_manager_ai_settings_activate:
					fields.data_layer_google_tag_manager_ai_settings_activate,
					data_layer_google_tag_manager_ai_settings_insights_activate:
					fields.data_layer_google_tag_manager_ai_settings_insights_activate,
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

	return (
		<div className="my-gutenberg-form">
			<SectionHeader
				title={ __(
					'Datalayer Reports Settings',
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
								'Activate Report Funnels',
								'datalayer-for-ecommerce-free'
							) }
							checked={
								fields.data_layer_google_tag_manager_ai_settings_activate
							}
							onChange={ ( newValue ) =>
								handleChange(
									newValue,
									'data_layer_google_tag_manager_ai_settings_activate'
								)
							}
							help={ __(
								'Enable this option to save DataLayer events locally and generate reports directly on your website.',
								'datalayer-for-ecommerce-free'
							) }
						/>
						<SelectControl
							__nextHasNoMarginBottom
							disabled
							label={ __(
								'Keep report data for',
								'datalayer-for-ecommerce-free'
							) }
							value="90"
							options={ EVENTS_RETENTION_DAYS.map( ( days ) => ( {
								label: sprintf(
									/* translators: %d: number of days. */
									__( '%d days', 'datalayer-for-ecommerce-free' ),
									days
								),
								value: String( days ),
							} ) ) }
							onChange={ () => {} }
							help={ __(
								'Saved events and sessions older than this are deleted automatically once a week, so the reports data does not keep growing.',
								'datalayer-for-ecommerce-free'
							) }
						/>
						<ToggleControl
							__nextHasNoMarginBottom
							disabled
							label={ __(
								'Activate Insights AI',
								'datalayer-for-ecommerce-free'
							) }
							checked={
								fields.data_layer_google_tag_manager_ai_settings_insights_activate
							}
							onChange={ ( newValue ) =>
								handleChange(
									newValue,
									'data_layer_google_tag_manager_ai_settings_insights_activate'
								)
							}
							help={ __(
								'Get automatic, human-friendly insights from your WooCommerce data',
								'datalayer-for-ecommerce-free'
							) }
						/>
						{ fields.data_layer_google_tag_manager_ai_settings_insights_activate && (
							<>
								<p className="description" style={ { marginBottom: '8px' } }>
									{ __(
										'AI Insights need an AI provider to work. Add your OpenAI API key to enable automatic, human-readable insights from your store data.',
										'datalayer-for-ecommerce-free'
									) }
								</p>

								<TextControl
									disabled
									label={ __(
										'OpenAI API Key',
										'datalayer-for-ecommerce-free'
									) }
									type="password"
									value={
										fields.data_layer_google_tag_manager_ai_settings_insights_openai_key
									}
									onChange={ ( value ) =>
										handleChange(
											value,
											'data_layer_google_tag_manager_ai_settings_insights_openai_key'
										)
									}
									help={
										<>
											{ __(
												'Your API key is used only to generate insights and is never shared.',
												'datalayer-for-ecommerce-free'
											) }{' '}
											<ExternalLink href="https://platform.openai.com/api-keys">
												{ __(
													'How to get your API key',
													'datalayer-for-ecommerce-free'
												) }
											</ExternalLink>
										</>
									}
								/>
							</>
						) }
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
export default PageFormAiSettings;
