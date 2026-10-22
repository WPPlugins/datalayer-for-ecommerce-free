/**
 * External dependencies
 */
import {
	Button,
	Card,
	CardBody,
	ExternalLink,
	TabPanel,
	TextControl,
} from '@wordpress/components';
import { SectionHeader } from '@woocommerce/components';
import { __ } from '@wordpress/i18n';

const PLATFORMS = [
	{
		name: 'Google Analytics 4',
		fields: [ __( 'Measurement ID', 'datalayer-for-ecommerce-free' ) ],
	},
	{
		name: 'Google Ads',
		fields: [ __( 'Conversion ID', 'datalayer-for-ecommerce-free' ) ],
	},
	{
		name: 'Meta (Facebook)',
		fields: [
			__( 'Pixel ID', 'datalayer-for-ecommerce-free' ),
			__( 'Catalog ID (optional)', 'datalayer-for-ecommerce-free' ),
		],
	},
	{
		name: 'TikTok',
		fields: [ __( 'Pixel ID', 'datalayer-for-ecommerce-free' ) ],
	},
	{
		name: 'Pinterest',
		fields: [ __( 'Tag ID', 'datalayer-for-ecommerce-free' ) ],
	},
	{
		name: 'Microsoft Ads (Bing)',
		fields: [ __( 'UET Tag ID', 'datalayer-for-ecommerce-free' ) ],
	},
];

const PersonalizedFile = () => (
	<>
		<p style={ { marginTop: 0 } }>
			{ __(
				'Fill in the IDs of the platforms you use and download a Google Tag Manager container ready to import.',
				'datalayer-for-ecommerce-free'
			) }
		</p>
		<div className="premium-function">
			<span>
				<ExternalLink
					href="https://woocommerce.com/products/datalayer-for-woocommerce/"
					className="link-premium-function"
				>
					Unlock with Premium
				</ExternalLink>
			</span>
			<div
				className="datalayer-gtm-personalized"
				style={ {
					display: 'grid',
					gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
					gap: '16px',
					marginTop: '24px',
				} }
			>
				{ PLATFORMS.map( ( platform ) => (
					<Card key={ platform.name }>
						<CardBody>
							<strong>{ platform.name }</strong>
							{ platform.fields.map( ( field ) => (
								<TextControl
									key={ field }
									__next40pxDefaultSize
									__nextHasNoMarginBottom
									disabled
									label={ field }
									value=""
									onChange={ () => {} }
								/>
							) ) }
						</CardBody>
					</Card>
				) ) }
			</div>
		</div>
	</>
);

const PageFormTags = () => {
	return (
		<div className="my-gutenberg-form">
			<SectionHeader
				title={ __( 'GTM Container', 'datalayer-for-ecommerce-free' ) }
			/>
			<TabPanel
				tabs={ [
					{
						name: 'import',
						title: __(
							'Import file',
							'datalayer-for-ecommerce-free'
						),
					},
					{
						name: 'personalized',
						title: __(
							'Personalized file',
							'datalayer-for-ecommerce-free'
						),
					},
				] }
			>
				{ ( tab ) => (
					<div style={ { paddingTop: '24px' } }>
						{ tab.name === 'import' && (
							<div className="form-buttons">
								<Button
									variant="primary"
									href="https://demoshop.arrayevida.com.br/wp-content/uploads/2024/07/workspace.zip"
								>
									{ __(
										'Download Import File GTM',
										'datalayer-for-ecommerce-free'
									) }
								</Button>
							</div>
						) }
						{ tab.name === 'personalized' && <PersonalizedFile /> }
					</div>
				) }
			</TabPanel>
		</div>
	);
};
export default PageFormTags;
