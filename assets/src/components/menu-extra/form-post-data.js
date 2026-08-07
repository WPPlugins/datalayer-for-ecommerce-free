/**
 * External dependencies
 */
import { useCallback, useEffect, useState } from '@wordpress/element';
import { useDispatch, useSelect } from '@wordpress/data';
import { Button, ToggleControl, Spinner, Tip, ExternalLink } from '@wordpress/components';
import { store as noticesStore } from '@wordpress/notices';
import { SectionHeader } from '@woocommerce/components';
import { __ } from '@wordpress/i18n';

const PagePostData = () => {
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
		data_layer_google_tag_manager_post_data_active: false,
		data_layer_google_tag_manager_post_data_page_title: false,
		data_layer_google_tag_manager_post_data_visitor_type: false,
		data_layer_google_tag_manager_post_data_page_post_type: false,
		data_layer_google_tag_manager_post_data_page_post_date: false,
		data_layer_google_tag_manager_post_data_page_post_author: false,
		data_layer_google_tag_manager_post_data_page_post_author_id: false,
		data_layer_google_tag_manager_post_data_page_category: false,
		data_layer_google_tag_manager_post_data_page_tags: false,
		data_layer_google_tag_manager_post_data_page_id: false,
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
					data_layer_google_tag_manager_post_data_active:
					fields.data_layer_google_tag_manager_post_data_active,
					data_layer_google_tag_manager_post_data_page_title:
					fields.data_layer_google_tag_manager_post_data_page_title,
					data_layer_google_tag_manager_post_data_visitor_type:
					fields.data_layer_google_tag_manager_post_data_visitor_type,
					data_layer_google_tag_manager_post_data_page_post_type:
					fields.data_layer_google_tag_manager_post_data_page_post_type,
					data_layer_google_tag_manager_post_data_page_post_date:
					fields.data_layer_google_tag_manager_post_data_page_post_date,
					data_layer_google_tag_manager_post_data_page_post_author:
					fields.data_layer_google_tag_manager_post_data_page_post_author,
					data_layer_google_tag_manager_post_data_page_post_author_id:
					fields.data_layer_google_tag_manager_post_data_page_post_author_id,
					data_layer_google_tag_manager_post_data_page_category:
					fields.data_layer_google_tag_manager_post_data_page_category,
					data_layer_google_tag_manager_post_data_page_tags:
					fields.data_layer_google_tag_manager_post_data_page_tags,
					data_layer_google_tag_manager_post_data_page_id:
					fields.data_layer_google_tag_manager_post_data_page_id,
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
				title={ __( 'Post Data', 'datalayer-for-ecommerce-free' ) }
			/>
			<div className="form-legend">
				<Tip>
					{ __(
						'Select the post data that will be used to trigger the',
						'datalayer-for-ecommerce-free'
					) }{ ' ' }
					<b>Pageview</b> event.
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
								'Active Event Pageview',
								'datalayer-for-ecommerce-free'
							) }
							checked={
								fields.data_layer_google_tag_manager_post_data_active
							}
							onChange={ ( newValue ) =>
								handleChange(
									newValue,
									'data_layer_google_tag_manager_post_data_active'
								)
							}
							help={ __(
								'Active Event Pageview',
								'datalayer-for-ecommerce-free'
							) }
						/>
						<ToggleControl
							__nextHasNoMarginBottom
							disabled
							label={ __(
								'Page Title',
								'datalayer-for-ecommerce-free'
							) }
							checked={
								fields.data_layer_google_tag_manager_post_data_page_title
							}
							onChange={ ( newValue ) =>
								handleChange(
									newValue,
									'data_layer_google_tag_manager_post_data_page_title'
								)
							}
							help={ __(
								'Insert pageTitle parameter',
								'datalayer-for-ecommerce-free'
							) }
						/>
						<ToggleControl
							__nextHasNoMarginBottom
							disabled
							label={ __(
								'Visitor Type',
								'datalayer-for-ecommerce-free'
							) }
							checked={
								fields.data_layer_google_tag_manager_post_data_visitor_type
							}
							onChange={ ( newValue ) =>
								handleChange(
									newValue,
									'data_layer_google_tag_manager_post_data_visitor_type'
								)
							}
							help={ __(
								'Insert visitorType parameter',
								'datalayer-for-ecommerce-free'
							) }
						/>
						<ToggleControl
							__nextHasNoMarginBottom
							disabled
							label={ __(
								'Page Post Type',
								'datalayer-for-ecommerce-free'
							) }
							checked={
								fields.data_layer_google_tag_manager_post_data_page_post_type
							}
							onChange={ ( newValue ) =>
								handleChange(
									newValue,
									'data_layer_google_tag_manager_post_data_page_post_type'
								)
							}
							help={ __(
								'Insert pagePostType parameter',
								'datalayer-for-ecommerce-free'
							) }
						/>
						<ToggleControl
							__nextHasNoMarginBottom
							disabled
							label={ __( 'Page Date', 'datalayer-for-ecommerce-free' ) }
							checked={
								fields.data_layer_google_tag_manager_post_data_page_post_date
							}
							onChange={ ( newValue ) =>
								handleChange(
									newValue,
									'data_layer_google_tag_manager_post_data_page_post_date'
								)
							}
							help={ __(
								'Insert pagePostDate parameter',
								'datalayer-for-ecommerce-free'
							) }
						/>
						<ToggleControl
							__nextHasNoMarginBottom
							disabled
							label={ __(
								'Page Author',
								'datalayer-for-ecommerce-free'
							) }
							checked={
								fields.data_layer_google_tag_manager_post_data_page_post_author
							}
							onChange={ ( newValue ) =>
								handleChange(
									newValue,
									'data_layer_google_tag_manager_post_data_page_post_author'
								)
							}
							help={ __(
								'Insert pagePostAuthor parameter',
								'datalayer-for-ecommerce-free'
							) }
						/>
						<ToggleControl
							__nextHasNoMarginBottom
							disabled
							label={ __(
								'Page Author ID',
								'datalayer-for-ecommerce-free'
							) }
							checked={
								fields.data_layer_google_tag_manager_post_data_page_post_author_id
							}
							onChange={ ( newValue ) =>
								handleChange(
									newValue,
									'data_layer_google_tag_manager_post_data_page_post_author_id'
								)
							}
							help={ __(
								'Insert pagePostAuthorId parameter',
								'datalayer-for-ecommerce-free'
							) }
						/>
						<ToggleControl
							__nextHasNoMarginBottom
							disabled
							label={ __(
								'Page Category',
								'datalayer-for-ecommerce-free'
							) }
							checked={
								fields.data_layer_google_tag_manager_post_data_page_category
							}
							onChange={ ( newValue ) =>
								handleChange(
									newValue,
									'data_layer_google_tag_manager_post_data_page_category'
								)
							}
							help={ __(
								'Insert pageCategory parameter',
								'datalayer-for-ecommerce-free'
							) }
						/>
						<ToggleControl
							__nextHasNoMarginBottom
							disabled
							label={ __( 'Page Tags', 'datalayer-for-ecommerce-free' ) }
							checked={
								fields.data_layer_google_tag_manager_post_data_page_tags
							}
							onChange={ ( newValue ) =>
								handleChange(
									newValue,
									'data_layer_google_tag_manager_post_data_page_tags'
								)
							}
							help={ __(
								'Insert pageTags parameter',
								'datalayer-for-ecommerce-free'
							) }
						/>
						<ToggleControl
							__nextHasNoMarginBottom
							disabled
							label={ __( 'Page ID', 'datalayer-for-ecommerce-free' ) }
							checked={
								fields.data_layer_google_tag_manager_post_data_page_id
							}
							onChange={ ( newValue ) =>
								handleChange(
									newValue,
									'data_layer_google_tag_manager_post_data_page_id'
								)
							}
							help={ __(
								'Insert pageId parameter',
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
export default PagePostData;
