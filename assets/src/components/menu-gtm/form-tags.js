/**
 * External dependencies
 */
import { Button } from '@wordpress/components';
import { SectionHeader } from '@woocommerce/components';
import { __ } from '@wordpress/i18n';

const PageFormTags = () => {
	return (
		<div className="my-gutenberg-form">
			<SectionHeader
				title={ __(
					'Google Tag Manager Tags Synchronization',
					'datalayer-for-ecommerce-free'
				) }
			/>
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
		</div>
	);
};
export default PageFormTags;
