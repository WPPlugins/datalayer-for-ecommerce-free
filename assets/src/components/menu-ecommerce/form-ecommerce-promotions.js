/**
 * External dependencies
 */
import { useCallback, useEffect, useState } from '@wordpress/element';
import { useDispatch, useSelect } from '@wordpress/data';
import {
	Button,
	Spinner,
	Tip,
	ExternalLink,
	TextControl,
	ToggleControl,
} from '@wordpress/components';
import { store as noticesStore } from '@wordpress/notices';
import { store as coreDataStore } from '@wordpress/core-data';
import { SectionHeader, SelectControl } from '@woocommerce/components';
import { __ } from '@wordpress/i18n';

const PageFormEcommercePromotions = () => {
	const { createSuccessNotice, createErrorNotice } =
		useDispatch( noticesStore );

	const dispatch = useDispatch();

	const [ isSaving, setIsSaving ] = useState( false );
	const [ isSenting, setIsSenting ] = useState( false );
	const [ currentlyDeletingId, setCurrentlyDeletingId ] = useState( null );
	const [ isCreateMessage, setCreateMessage ] = useState( false );
	const openCreateMessage = () => setCreateMessage( true );
	const closeCreateMessage = () => setCreateMessage( false );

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

	const getProducts = useSelect(
		( select ) =>
			select( coreDataStore ).getEntityRecords(
				'postType',
				'product',
				{ per_page: -1 }
			),
		[]
	);

	const [ fields, setFields ] = useState( {
		data_layer_google_tag_manager_promotions: [],
	} );
	const [ editedPromotionFields, setEditedPromotionFields ] = useState( {} );
	const productsOptions = getProducts
		? getProducts.map( ( product ) => ( {
			key: product.id,
			label: product.title.rendered,
			value: { id: product.id },
		} ) )
		: [];

	const handleChange = useCallback( ( newText, fieldKey ) => {
		setEditedPromotionFields( ( prevFields ) => ( {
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

	const openCreateForm = () => {
		const promotions = fields.data_layer_google_tag_manager_promotions;
		let newId = 1;

		if ( promotions.length > 0 ) {
			const maxId = Math.max(
				...promotions.map( ( promotion ) =>
					parseInt( promotion.id, 10 )
				)
			);
			newId = maxId + 1;
		}

		const promotionToEdit = {
			id: newId,
			status: false,
			promotion_id: '',
			promotion_name: '',
			creative_name: '',
			creative_slot: '',
		};
		setEditedPromotionFields( promotionToEdit );
		openCreateMessage();
	};

	const handleEdit = ( promotionId ) => {
		openCreateMessage();
		const promotionToEdit =
			fields.data_layer_google_tag_manager_promotions.find(
				( promotion ) => promotion.id === promotionId
			);
		setEditedPromotionFields( promotionToEdit );
	};

	const handleSave = async () => {
		try {
			setIsSaving( true );

			const updatedPromotions =
				fields.data_layer_google_tag_manager_promotions.map(
					( promotion ) =>
						promotion.id === editedPromotionFields.id
							? { ...promotion, ...editedPromotionFields }
							: promotion
				);

			if (
				! fields.data_layer_google_tag_manager_promotions.find(
					( promotion ) => promotion.id === editedPromotionFields.id
				)
			) {
				updatedPromotions.push( editedPromotionFields );
			}

			setFields( {
				...fields,
				data_layer_google_tag_manager_promotions: updatedPromotions,
			} );

			await dispatch( 'shop-datalayer-for-ecommerce-free' ).saveSettings(
				{
					data_layer_google_tag_manager_promotions: updatedPromotions,
				},
				fields
			);

			setIsSaving( false );
			closeCreateMessage();

			createSuccessNotice(
				__( 'Promotion saved!', 'datalayer-for-ecommerce-free' ),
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

	const handleDelete = async ( promotionId ) => {
		try {
			setIsSenting( true );

			setCurrentlyDeletingId( promotionId );

			const updatedPromotions =
				fields.data_layer_google_tag_manager_promotions.filter(
					( promotion ) => promotion.id !== promotionId
				);

			setFields( {
				...fields,
				data_layer_google_tag_manager_promotions: updatedPromotions,
			} );

			await dispatch( 'shop-datalayer-for-ecommerce-free' ).saveSettings(
				{
					data_layer_google_tag_manager_promotions: updatedPromotions,
				},
				fields
			);

			setIsSenting( false );
			setCurrentlyDeletingId( null );

			createSuccessNotice(
				__( 'Promotion deleted!', 'datalayer-for-ecommerce-free' ),
				{
					type: 'snackbar',
				}
			);
		} catch ( error ) {
			// eslint-disable-next-line no-console
			console.error( 'Error deleting promotion:', error );
			setCurrentlyDeletingId( null );
			createErrorNotice(
				'An error occurred while deleting the promotion.',
				{
					type: 'snackbar',
				}
			);
		}
	};

	return (
		<div className="my-gutenberg-form">
			<SectionHeader
				title={ __(
					'Ecommerce Promotions',
					'datalayer-for-ecommerce-free'
				) }
			/>
			<div className="form-legend">
				<Tip>
					{ __(
						'Create the promotions that will be used to trigger the',
						'datalayer-for-ecommerce-free'
					) }{ ' ' }
					<b>select_promotion</b> and <b>view_promotion</b> events.{ ' ' }
					<ExternalLink href="https://developers.google.com/analytics/devguides/collection/ga4/ecommerce?hl=en&client_type=gtm#apply_promotions">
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
					{ ! isCreateMessage ? (
						<>
							<div className='premium-function'>
								<span>
									<ExternalLink href="https://woocommerce.com/products/datalayer-for-woocommerce/" className='link-premium-function'>
										Unlock with Premium
									</ExternalLink>
								</span>
								<table className="wp-list-table widefat fixed striped table-view-list">
									<thead>
									<tr>
										<td style={ { width: 100 } }>#</td>
										<td>
											{ __(
												'Promotion ID',
												'datalayer-for-ecommerce-free'
											) }
										</td>
										<td>
											{ __(
												'Promotion Name',
												'datalayer-for-ecommerce-free'
											) }
										</td>
										<td style={ { width: 100 } }>
											{ __(
												'Status',
												'datalayer-for-ecommerce-free'
											) }
										</td>
										<td style={ { width: 450 } }>
											{ __(
												'Actions',
												'datalayer-for-ecommerce-free'
											) }
										</td>
									</tr>
									</thead>
									<tbody>
									{ fields.data_layer_google_tag_manager_promotions.map(
										( promotion, index ) => (
											<tr key={ index }>
												<td>{ promotion.id }</td>
												<td>
													{ promotion.promotion_id }
												</td>
												<td>
													{ promotion.promotion_name }
												</td>
												<td>
													<b>
														{ promotion.status
															? __(
																'Active',
																'datalayer-for-ecommerce-free'
															)
															: __(
																'Inactive',
																'datalayer-for-ecommerce-free'
															) }
													</b>
												</td>
												<td>
													<div className="form-buttons">
														<Button
															onClick={ () =>
																handleEdit(
																	promotion.id
																)
															}
															variant="secondary"
														>
															{ __(
																'Edit',
																'datalayer-for-ecommerce-free'
															) }
														</Button>
														<Button
															onClick={ () =>
																handleDelete(
																	promotion.id
																)
															}
															variant="secondary"
															disabled={
																isSenting &&
																promotion.id ===
																currentlyDeletingId
															}
														>
															{ isSenting &&
															promotion.id ===
															currentlyDeletingId ? (
																<>
																	<Spinner />
																	{ __(
																		'Deleting',
																		'datalayer-for-ecommerce-free'
																	) }
																</>
															) : (
																__(
																	'Delete',
																	'datalayer-for-ecommerce-free'
																)
															) }
														</Button>
													</div>
												</td>
											</tr>
										)
									) }
									</tbody>
								</table>
								<div className="form-fields-button">
									<Button
										onClick={ openCreateForm }
										variant="primary"
										disabled
									>
										{ __(
											'Create',
											'datalayer-for-ecommerce-free'
										) }
									</Button>
								</div>
							</div>
						</>
					) : (
						<>
							<div className="form-fields">
								<ToggleControl
									__nextHasNoMarginBottom
									label={ __(
										'Status Promotion',
										'datalayer-for-ecommerce-free'
									) }
									checked={ editedPromotionFields.status }
									onChange={ ( newValue ) =>
										handleChange( newValue, 'status' )
									}
									help={ __(
										'Select promotion status',
										'datalayer-for-ecommerce-free'
									) }
								/>
								<TextControl
									__next40pxDefaultSize
									__nextHasNoMarginBottom
									label={ __(
										'Promotion ID',
										'datalayer-for-ecommerce-free'
									) }
									value={ editedPromotionFields.promotion_id }
									onChange={ ( newValue ) =>
										handleChange( newValue, 'promotion_id' )
									}
									help={ __(
										'The ID of the promotion associated with the event',
										'datalayer-for-ecommerce-free'
									) }
								/>
								<TextControl
									__next40pxDefaultSize
									__nextHasNoMarginBottom
									label={ __(
										'Promotion Name',
										'datalayer-for-ecommerce-free'
									) }
									value={
										editedPromotionFields.promotion_name
									}
									onChange={ ( newValue ) =>
										handleChange(
											newValue,
											'promotion_name'
										)
									}
									help={ __(
										'The name of the promotion associated with the event',
										'datalayer-for-ecommerce-free'
									) }
								/>
								<TextControl
									__next40pxDefaultSize
									__nextHasNoMarginBottom
									label={ __(
										'Creative Name',
										'datalayer-for-ecommerce-free'
									) }
									value={
										editedPromotionFields.creative_name
									}
									onChange={ ( newValue ) =>
										handleChange(
											newValue,
											'creative_name'
										)
									}
									help={ __(
										'The name of the promotional creative',
										'datalayer-for-ecommerce-free'
									) }
								/>
								<TextControl
									__next40pxDefaultSize
									__nextHasNoMarginBottom
									label={ __(
										'Creative Slot',
										'datalayer-for-ecommerce-free'
									) }
									value={
										editedPromotionFields.creative_slot
									}
									onChange={ ( newValue ) =>
										handleChange(
											newValue,
											'creative_slot'
										)
									}
									help={ __(
										'The name of the promotional creative slot associated with the event',
										'datalayer-for-ecommerce-free'
									) }
								/>

								<label
									className="components-base-control__label css-1v57ksj ej5x27r2 label_external"
									htmlFor="woocommerce-select-control-1"
								>
									Products
								</label>
								<SelectControl
									label={ __(
										'Select products',
										'datalayer-for-ecommerce-free'
									) }
									help={ __(
										'Select the products for which the event will be triggered',
										'datalayer-for-ecommerce-free'
									) }
									options={ productsOptions }
									selected={ editedPromotionFields.products }
									onChange={ ( newValue ) =>
										handleChange( newValue, 'products' )
									}
									isSearchable
									multiple={ true }
									showClearButton={ true }
									hideBeforeSearch={ true }
									staticList={ true }
								/>
								<div className="form-buttons">
									<Button
										onClick={ closeCreateMessage }
										variant="secondary"
									>
										{ __(
											'Cancel',
											'datalayer-for-ecommerce-free'
										) }
									</Button>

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
											__(
												'Save',
												'datalayer-for-ecommerce-free'
											)
										) }
									</Button>
								</div>
							</div>
						</>
					) }
				</>
			) }
		</div>
	);
};
export default PageFormEcommercePromotions;
