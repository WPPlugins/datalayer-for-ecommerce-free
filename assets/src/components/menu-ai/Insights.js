import InsightCard from './InsightCard';
import { __ } from '@wordpress/i18n';

const PLACEHOLDER_TEXT = __( 'Enable AI Insights to view insights.', 'datalayer-for-ecommerce-free' );

const SUMMARY = {
	slug: 'summary',
	insight: PLACEHOLDER_TEXT,
};

const INSIGHTS = [
	{ slug: 'orders-overview', insight: PLACEHOLDER_TEXT },
	{ slug: 'products-performance', insight: PLACEHOLDER_TEXT },
	{ slug: 'payment-methods', insight: PLACEHOLDER_TEXT },
	{ slug: 'customers-overview', insight: PLACEHOLDER_TEXT },
];

const Insights = () => {
	return (
		<div className="insights-container">
			<div className="insights-container__featured">
				<InsightCard data={ SUMMARY } variant="featured" />
			</div>

			<div className="insights-container__grid">
				{ INSIGHTS.map( ( data ) => (
					<InsightCard key={ data.slug } data={ data } />
				) ) }
			</div>
		</div>
	);
};

export default Insights;