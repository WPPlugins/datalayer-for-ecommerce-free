/**
 * External dependencies
 */
import { SectionHeader } from '@woocommerce/components';
import {
	Card,
	CardHeader,
	CardBody,
	Flex,
	FlexItem,
	Button,
	__experimentalHeading as Heading,
} from '@wordpress/components';
import { __ } from '@wordpress/i18n';

const PageHelp = () => {
	return (
		<div className="my-gutenberg-form">
			<SectionHeader
				title={ __( 'Help', 'datalayer-for-ecommerce-free' ) }
			/>
			<Flex gap="20" justify="flex-start">
				<FlexItem>
					<Card>
						<CardHeader>
							<Heading level={ 1 }>
								{ __(
									'Contact us',
									'datalayer-for-ecommerce-free'
								) }
							</Heading>
						</CardHeader>
						<CardBody>
							<Button
								variant="secondary"
								href="https://wordpress.org/support/plugin/datalayer-for-ecommerce-free/"
								target="_blank"
							>
								{ __(
									'Create ticket',
									'datalayer-for-ecommerce-free'
								) }
							</Button>
						</CardBody>
					</Card>
				</FlexItem>
				<FlexItem>
					<Card>
						<CardHeader>
							<Heading level={ 1 }>
								{ __(
									'Configuration',
									'datalayer-for-ecommerce-free'
								) }
							</Heading>
						</CardHeader>
						<CardBody>
							<Button
								variant="secondary"
								href="https://wordpress.org/plugins/datalayer-for-ecommerce-free/#installation"
								target="_blank"
							>
								{ __(
									'View documentation',
									'datalayer-for-ecommerce-free'
								) }
							</Button>
						</CardBody>
					</Card>
				</FlexItem>
				<FlexItem>
					<Card>
						<CardHeader>
							<Heading level={ 1 }>
								{ __( 'Review', 'datalayer-for-ecommerce-free' ) }
							</Heading>
						</CardHeader>
						<CardBody>
							<Button
								variant="secondary"
								href="https://wordpress.org/support/plugin/datalayer-for-ecommerce-free/reviews/#new-post"
								target="_blank"
							>
								{ __(
									'Send your review',
									'datalayer-for-ecommerce-free'
								) }
							</Button>
						</CardBody>
					</Card>
				</FlexItem>
			</Flex>
		</div>
	);
};
export default PageHelp;
