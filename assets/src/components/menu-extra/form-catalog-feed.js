/**
 * External dependencies
 */
import { useCallback, useEffect, useState } from '@wordpress/element';
import { useDispatch, useSelect } from '@wordpress/data';
import {
	Button,
	Spinner,
	Tip,
	SelectControl,
	TextControl,
	ToggleControl,
	ExternalLink
} from '@wordpress/components';
import { store as noticesStore } from '@wordpress/notices';
import { SectionHeader } from '@woocommerce/components';
import { __ } from '@wordpress/i18n';
import apiFetch from '@wordpress/api-fetch';
import { store as coreDataStore } from '@wordpress/core-data';


const PageCatalogFeed = () => {
	const { createSuccessNotice, createErrorNotice } =
		useDispatch( noticesStore );

	const dispatch = useDispatch();

	const [ isSaving, setIsSaving ] = useState( false );
	const [ isSenting, setIsSenting ] = useState( false );
	const [ currentlyDeletingId, setCurrentlyDeletingId ] = useState( null );
	const [ isCreateMessage, setCreateMessage ] = useState( false );
	const openCreateMessage = () => setCreateMessage( true );
	const closeCreateMessage = () => setCreateMessage( false );
	const [ productMetaFields ] = useState( [] );
	const [ productCustomLabels ] = useState( [] );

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
		data_layer_google_tag_manager_catalog_feed: [],
	} );
	const [ editedCatalogFields, setEditedCatalogFields ] = useState( {} );

	const productBrandsOptions = getBrands
		? getBrands.map( ( taxonomy ) => ( {
			label: taxonomy.labels.name,
			value: taxonomy.slug,
		} ) )
		: [];

	productBrandsOptions.unshift( { label: 'Do not use', value: 'none' } );

	const handleChange = useCallback( ( newText, fieldKey ) => {
		setEditedCatalogFields( ( prevFields ) => ( {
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

	const openCreateForm = () => {
		const catalogs = fields.data_layer_google_tag_manager_catalog_feed;
		let newId = 1;

		if ( catalogs.length > 0 ) {
			const maxId = Math.max(
				...catalogs.map( ( catalog ) =>
					parseInt( catalog.id, 10 )
				)
			);
			newId = maxId + 1;
		}

		const catalogToEdit = {
			id: newId,
			status: false,
			name: '',
			type: '',
			feedUrl: '',
			idSettings: '',
			description: '',
			availability: '',
			brands: '',
			quantity_to_sell_on_facebook: '',
			gtin: '',
			mpn: '',
			google_product_category: [],
			identifier_exists: '',
			custom_label_0: '',
			custom_label_1: '',
			custom_label_2: '',
			custom_label_3: '',
			custom_label_4: '',
		};
		setEditedCatalogFields( catalogToEdit );
		openCreateMessage();
	};

	const handleEdit = ( catalogId ) => {
		openCreateMessage();
		const catalogToEdit =
			fields.data_layer_google_tag_manager_catalog_feed.find(
				( catalog ) => catalog.id === catalogId
			);
		setEditedCatalogFields( catalogToEdit );
	};

	const handleSave = async () => {
		try {
			setIsSaving( true );

			const updatedCatalogs =
				fields.data_layer_google_tag_manager_catalog_feed.map(
					( catalog ) =>
						catalog.id === editedCatalogFields.id
							? { ...catalog, ...editedCatalogFields }
							: catalog
				);

			if (
				! fields.data_layer_google_tag_manager_catalog_feed.find(
					( catalog ) => catalog.id === editedCatalogFields.id
				)
			) {
				updatedCatalogs.push( editedCatalogFields );
			}

			setFields( {
				...fields,
				data_layer_google_tag_manager_catalog_feed: updatedCatalogs,
			} );

			await dispatch( 'shop-datalayer-for-ecommerce-free' ).saveSettings(
				{
					data_layer_google_tag_manager_catalog_feed: updatedCatalogs,
				},
				fields
			);

			setIsSaving( false );
			closeCreateMessage();

			createSuccessNotice(
				__( 'Catalog Feed saved!', 'datalayer-for-ecommmerce-free' ),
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

	const handleDelete = async ( catalogId, feedUrl ) => {
		try {
			setIsSenting( true );
			setCurrentlyDeletingId( catalogId );

			await apiFetch({
				path: '/datalayer-for-ecommmerce-free/v1/delete-catalog-feed-file',
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ feedUrl }),
			});

			const updatedCatalogs =
				fields.data_layer_google_tag_manager_catalog_feed.filter(
					( catalog ) => catalog.id !== catalogId
				);

			setFields( {
				...fields,
				data_layer_google_tag_manager_catalog_feed: updatedCatalogs,
			} );

			await dispatch( 'shop-datalayer-for-ecommerce-free' ).saveSettings(
				{
					data_layer_google_tag_manager_catalog_feed: updatedCatalogs,
				},
				fields
			);

			setIsSenting( false );
			setCurrentlyDeletingId( null );

			createSuccessNotice(
				__( 'Catalog Feed deleted!', 'datalayer-for-ecommmerce-free' ),
				{
					type: 'snackbar',
				}
			);
		} catch ( error ) {
			// eslint-disable-next-line no-console
			console.error( 'Error deleting catalog:', error );
			setCurrentlyDeletingId( null );
			createErrorNotice(
				'An error occurred while deleting the catalog.',
				{
					type: 'snackbar',
				}
			);
		}
	};

	const generateFeed = async () => {
		try {
			setIsSaving( true );
			const response = await apiFetch( {
				method: 'GET',
				path: '/datalayer-for-ecommmerce-free/v1/generate-feed',
			} );
			if (response) {
				const updatedCatalogs = fields.data_layer_google_tag_manager_catalog_feed.map(catalog => {
					const feed = response.find(feed => feed.id === catalog.id);
					return feed ? { ...catalog, feedUrl: feed.feed_url } : catalog;
				});

				setFields(prevFields => ({
					...prevFields,
					data_layer_google_tag_manager_catalog_feed: updatedCatalogs
				}));

				await dispatch( 'shop-datalayer-for-ecommerce-free' ).saveSettings(
					{
						data_layer_google_tag_manager_catalog_feed: updatedCatalogs,
					},
					fields
				);

				createSuccessNotice(
					__( 'Generated feed catalog!', 'datalayer-for-ecommmerce-free' ),
					{
						type: 'snackbar',
					}
				);

				setIsSaving( false );
			}
		} catch ( error ) {
			// eslint-disable-next-line no-console
			console.error( error );
			createErrorNotice( error.message + '. Please inform your system administrator.', {
				explicitDismiss: true,
				type: 'snackbar',
				icon: '⛔',
			} );
			setIsSaving( false );
		}
	};

	return (
		<div className="my-gutenberg-form">
			<SectionHeader
				title={ __( 'Catalog Feed', 'datalayer-for-ecommmerce-free' ) }
			/>
			<div className="form-legend">
				<Tip>
					{ __(
						'Create a Catalog Feed files for platforms.',
						'datalayer-for-ecommmerce-free'
					) }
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
												'Catalog Name',
												'datalayer-for-ecommmerce-free'
											) }
										</td>
										<td>
											{ __(
												'Catalog Type',
												'datalayer-for-ecommmerce-free'
											) }
										</td>
										<td>
											{ __(
												'Status',
												'datalayer-for-ecommmerce-free'
											) }
										</td>
										<td style={ { width: 450 } }>
											{ __(
												'Actions',
												'datalayer-for-ecommmerce-free'
											) }
										</td>
									</tr>
									</thead>
									<tbody>
									{ fields.data_layer_google_tag_manager_catalog_feed.map(
										( catalog, index ) => (
											<tr key={ index }>
												<td>{ catalog.id }</td>
												<td>
													{ catalog.name }
												</td>
												<td>
													{ catalog.type }
												</td>
												<td>
													<b>
														{ catalog.status
															? __(
																'Active',
																'datalayer-for-ecommmerce-free'
															)
															: __(
																'Inactive',
																'datalayer-for-ecommmerce-free'
															) }
													</b>
												</td>
												<td>
													<div className="form-buttons">
														<Button
															onClick={ () =>
																handleEdit(
																	catalog.id
																)
															}
															variant="secondary"
														>
															{ __(
																'Edit',
																'datalayer-for-ecommmerce-free'
															) }
														</Button>
														<Button
															onClick={ () =>
																handleDelete(
																	catalog.id,
																	catalog.feedUrl
																)
															}
															variant="secondary"
															disabled={
																isSenting &&
																catalog.id ===
																currentlyDeletingId
															}
														>
															{ isSenting &&
															catalog.id ===
															currentlyDeletingId ? (
																<>
																	<Spinner />
																	{ __(
																		'Deleting',
																		'datalayer-for-ecommmerce-free'
																	) }
																</>
															) : (
																__(
																	'Delete',
																	'datalayer-for-ecommmerce-free'
																)
															) }
														</Button>
														{ catalog.feedUrl ? (
															<Button
																variant="secondary"
																href={catalog.feedUrl}
																target='_blank'
															>
																{ __(
																	'View Feed',
																	'datalayer-for-ecommmerce-free'
																) }
															</Button>
														) : null }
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
											'datalayer-for-ecommmerce-free'
										) }
									</Button>
									<Button
										onClick={ generateFeed }
										variant="secondary"
										style={{ marginLeft: '10px' }}
										disabled
									>
										{ isSaving ? (
											<>
												<Spinner />
												{ __(
													'Generating',
													'datalayer-for-ecommmerce-free'
												) }
											</>
										) : (
											__(
												'Generate Feed',
												'datalayer-for-ecommmerce-free'
											)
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
										'Status Catalog',
										'datalayer-for-ecommmerce-free'
									) }
									checked={ editedCatalogFields.status }
									onChange={ ( newValue ) =>
										handleChange( newValue, 'status' )
									}
									help={ __(
										'Select catalog status',
										'datalayer-for-ecommmerce-free'
									) }
								/>
								<TextControl
									__next40pxDefaultSize
									__nextHasNoMarginBottom
									label={ __(
										'Catalog Name',
										'datalayer-for-ecommmerce-free'
									) }
									value={
										editedCatalogFields.name
									}
									onChange={ ( newValue ) =>
										handleChange(
											newValue,
											'name'
										)
									}
									help={ __(
										'The name of the catalog',
										'datalayer-for-ecommmerce-free'
									) }
								/>
								<SelectControl
									__next40pxDefaultSize
									__nextHasNoMarginBottom
									label={ __(
										'Catalog Type',
										'datalayer-for-ecommmerce-free'
									) }
									help={ __(
										'The type of the catalog',
										'datalayer-for-ecommmerce-free'
									) }
									value={ editedCatalogFields.type }
									options={ [
										{ label: 'Select type', value: '' },
										{ label: 'Google Merchant', value: 'Google Merchant' },
										{ label: 'Facebook', value: 'Facebook' },
									] }
									onChange={ ( newValue ) =>
										handleChange(
											newValue,
											'type'
										)
									}
								/>
								<SelectControl
									__next40pxDefaultSize
									__nextHasNoMarginBottom
									label={ __(
										'ID',
										'datalayer-for-ecommmerce-free'
									) }
									value={
										editedCatalogFields.idSettings
									}
									options={ [
										{ label: 'Select', value: '' },
										{ label: 'ID', value: 'ID' },
										{ label: 'SKU', value: 'SKU' },
									] }
									onChange={ ( newValue ) =>
										handleChange(
											newValue,
											'idSettings'
										)
									}
									help={ __(
										'Select if item show ID or SKU',
										'datalayer-for-ecommmerce-free'
									) }
								/>
								<SelectControl
									__next40pxDefaultSize
									__nextHasNoMarginBottom
									label={ __(
										'Description',
										'datalayer-for-ecommmerce-free'
									) }
									value={
										editedCatalogFields.description
									}
									options={ [
										{ label: 'Select', value: '' },
										{ label: 'Short description', value: 'Short description' },
										{ label: 'Full description', value: 'Full description' },
									] }
									onChange={ ( newValue ) =>
										handleChange(
											newValue,
											'description'
										)
									}
									help={ __(
										'Select what description to use for the item',
										'datalayer-for-ecommmerce-free'
									) }
								/>
								<SelectControl
									__next40pxDefaultSize
									__nextHasNoMarginBottom
									label={ __(
										'Availability',
										'datalayer-for-ecommmerce-free'
									) }
									value={
										editedCatalogFields.availability
									}
									options={ [
										{ label: 'Select', value: '' },
										{ label: 'All products', value: 'All products' },
										{ label: 'Only Stock', value: 'Only Stock' },
									] }
									onChange={ ( newValue ) =>
										handleChange(
											newValue,
											'availability'
										)
									}
									help={ __(
										'Select how show the item availability',
										'datalayer-for-ecommmerce-free'
									) }
								/>
								<SelectControl
									__next40pxDefaultSize
									__nextHasNoMarginBottom
									label={ __(
										'Product Brands',
										'datalayer-for-ecommmerce-free'
									) }
									value={
										editedCatalogFields.brands
									}
									options={ productBrandsOptions }
									onChange={ ( newValue ) =>
										handleChange(
											newValue,
											'brands'
										)
									}
									help={ __(
										'Select the taxonomy containing Product Brands',
										'datalayer-for-ecommmerce-free'
									) }
								/>
								<ToggleControl
									__nextHasNoMarginBottom
									label={ __(
										'Quantity to sell on facebook',
										'datalayer-for-ecommmerce-free'
									) }
									checked={ editedCatalogFields.quantity_to_sell_on_facebook }
									onChange={ ( newValue ) =>
										handleChange( newValue, 'quantity_to_sell_on_facebook' )
									}
									help={ __(
										'Add quantity_to_sell_on_facebook with stock value',
										'datalayer-for-ecommmerce-free'
									) }
								/>
								<SelectControl
									__next40pxDefaultSize
									__nextHasNoMarginBottom
									label={ __(
										'GTIN',
										'datalayer-for-ecommmerce-free'
									) }
									value={
										editedCatalogFields.gtin
									}
									options={ productMetaFields }
									onChange={ ( newValue ) =>
										handleChange(
											newValue,
											'gtin'
										)
									}
									help={ __(
										'Select what field represent GTIN',
										'datalayer-for-ecommmerce-free'
									) }
								/>
								<SelectControl
									__next40pxDefaultSize
									__nextHasNoMarginBottom
									label={ __(
										'MPN',
										'datalayer-for-ecommmerce-free'
									) }
									value={
										editedCatalogFields.mpn
									}
									options={ productMetaFields }
									onChange={ ( newValue ) =>
										handleChange(
											newValue,
											'mpn'
										)
									}
									help={ __(
										'Select what field represent MPN',
										'datalayer-for-ecommmerce-free'
									) }
								/>
								<SelectControl
									__next40pxDefaultSize
									__nextHasNoMarginBottom
									label={ __(
										'Identifier exists',
										'datalayer-for-ecommmerce-free'
									) }
									value={
										editedCatalogFields.identifier_exists
									}
									options={ [
										{ label: 'Do not use', value: '' },
										{ label: 'Yes', value: 'yes' },
										{ label: 'No', value: 'no' },
									] }
									onChange={ ( newValue ) =>
										handleChange(
											newValue,
											'identifier_exists'
										)
									}
									help={ __(
										'Select if item show Yes or No in parameter identifier_exists',
										'datalayer-for-ecommmerce-free'
									) }
								/>
								<SelectControl
									__next40pxDefaultSize
									__nextHasNoMarginBottom
									label={ __(
										'Custom label 0',
										'datalayer-for-ecommmerce-free'
									) }
									value={
										editedCatalogFields.custom_label_0
									}
									options={ productCustomLabels }
									onChange={ ( newValue ) =>
										handleChange(
											newValue,
											'custom_label_0'
										)
									}
									help={ __(
										'Select what field represent custom_label_0',
										'datalayer-for-ecommmerce-free'
									) }
								/>
								<SelectControl
									__next40pxDefaultSize
									__nextHasNoMarginBottom
									label={ __(
										'Custom label 1',
										'datalayer-for-ecommmerce-free'
									) }
									value={
										editedCatalogFields.custom_label_1
									}
									options={ productCustomLabels }
									onChange={ ( newValue ) =>
										handleChange(
											newValue,
											'custom_label_1'
										)
									}
									help={ __(
										'Select what field represent custom_label_1',
										'datalayer-for-ecommmerce-free'
									) }
								/>
								<SelectControl
									__next40pxDefaultSize
									__nextHasNoMarginBottom
									label={ __(
										'Custom label 2',
										'datalayer-for-ecommmerce-free'
									) }
									value={
										editedCatalogFields.custom_label_2
									}
									options={ productCustomLabels }
									onChange={ ( newValue ) =>
										handleChange(
											newValue,
											'custom_label_2'
										)
									}
									help={ __(
										'Select what field represent custom_label_2',
										'datalayer-for-ecommmerce-free'
									) }
								/>
								<SelectControl
									__next40pxDefaultSize
									__nextHasNoMarginBottom
									label={ __(
										'Custom label 3',
										'datalayer-for-ecommmerce-free'
									) }
									value={
										editedCatalogFields.custom_label_3
									}
									options={ productCustomLabels }
									onChange={ ( newValue ) =>
										handleChange(
											newValue,
											'custom_label_3'
										)
									}
									help={ __(
										'Select what field represent custom_label_3',
										'datalayer-for-ecommmerce-free'
									) }
								/>
								<SelectControl
									__next40pxDefaultSize
									__nextHasNoMarginBottom
									label={ __(
										'Custom label 4',
										'datalayer-for-ecommmerce-free'
									) }
									value={
										editedCatalogFields.custom_label_4
									}
									options={ productCustomLabels }
									onChange={ ( newValue ) =>
										handleChange(
											newValue,
											'custom_label_4'
										)
									}
									help={ __(
										'Select what field represent custom_label_4',
										'datalayer-for-ecommmerce-free'
									) }
								/>
								<div className="form-buttons">
									<Button
										onClick={ closeCreateMessage }
										variant="secondary"
									>
										{ __(
											'Cancel',
											'datalayer-for-ecommmerce-free'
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
													'datalayer-for-ecommmerce-free'
												) }
											</>
										) : (
											__(
												'Save',
												'datalayer-for-ecommmerce-free'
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
export default PageCatalogFeed;
