/**
 * External dependencies
 */
import { useCallback, useEffect, useState } from '@wordpress/element';
import { useDispatch, useSelect } from '@wordpress/data';
import { Button, ToggleControl, Spinner, ExternalLink } from '@wordpress/components';
import { store as noticesStore } from '@wordpress/notices';
import { SectionHeader } from '@woocommerce/components';
import { __, sprintf } from '@wordpress/i18n';

const PageFormDebug = ( onSaveFinished ) => {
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
		data_layer_google_tag_manager_debug_activate: false,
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
					data_layer_google_tag_manager_debug_activate:
					fields.data_layer_google_tag_manager_debug_activate,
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
			console.error( 'Error saving settings:', error );
			createErrorNotice( 'An error occurred while saving settings.', {
				type: 'snackbar',
			} );
		}
	};

	const data_layer_google_tag_manager_debug_activate_helpText = (
		<>
			{ __(
				'Activate DEBUG BAR TEST MODE',
				'datalayer-for-ecommerce-free'
			) }
		</>
	);

	return (
		<div className="my-gutenberg-form">
			<SectionHeader
				title={ __( 'Extra Debug Bar', 'datalayer-for-ecommerce-free' ) }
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
									'Activate Test Debugger Bar',
									'datalayer-for-ecommerce-free'
								) }
								checked={
									fields.data_layer_google_tag_manager_debug_activate
								}
								onChange={ ( newValue ) =>
									handleChange(
										newValue,
										'data_layer_google_tag_manager_debug_activate'
									)
								}
								help={
									data_layer_google_tag_manager_debug_activate_helpText
								}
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
export default PageFormDebug;
