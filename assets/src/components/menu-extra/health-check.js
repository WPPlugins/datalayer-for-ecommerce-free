/**
 * External dependencies
 */
import { useState } from '@wordpress/element';
import { Button, Tip, SelectControl, TabPanel, ExternalLink } from '@wordpress/components';
import { SectionHeader } from '@woocommerce/components';
import { __ } from '@wordpress/i18n';

const STATUS_CONFIG = {
	success: { color: '#00a32a', icon: '✓' },
	warning: { color: '#dba617', icon: '⚠' },
	error:   { color: '#d63638', icon: 'x' },
	info:    { color: '#0073aa', icon: 'ℹ' },
};

const CHECK_CATEGORIES = {
	datalayer:         __( 'DataLayer', 'datalayer-for-ecommerce-free' ),
	gtm:               __( 'GTM Setup', 'datalayer-for-ecommerce-free' ),
	consent_active:    __( 'Consent Mode', 'datalayer-for-ecommerce-free' ),
	consent_signals:   __( 'Consent Defaults', 'datalayer-for-ecommerce-free' ),
	consent_mechanism: __( 'Consent Update', 'datalayer-for-ecommerce-free' ),
	content_ids:       __( 'Content IDs', 'datalayer-for-ecommerce-free' ),
	user_info:         __( 'User Info', 'datalayer-for-ecommerce-free' ),
	s2s:               __( 'Server-to-Server', 'datalayer-for-ecommerce-free' ),
};

const CHECK_ORDER = [
	'datalayer',
	'gtm',
	'consent_active',
	'consent_signals',
	'consent_mechanism',
	'content_ids',
	'user_info',
	's2s',
];

const EXAMPLE_CHECKS = {
	datalayer:         { status: 'success', title: __( 'DataLayer is present on the page', 'datalayer-for-ecommerce-free' ), description: __( 'window.dataLayer detected before GTM loads.', 'datalayer-for-ecommerce-free' ) },
	gtm:               { status: 'success', title: __( 'Google Tag Manager container found', 'datalayer-for-ecommerce-free' ), description: __( 'GTM-XXXXXX is loading on the storefront.', 'datalayer-for-ecommerce-free' ) },
	consent_active:    { status: 'warning', title: __( 'Consent Mode is not configured', 'datalayer-for-ecommerce-free' ), description: __( 'No default consent state was found before GTM loads.', 'datalayer-for-ecommerce-free' ) },
	consent_signals:   { status: 'info', title: __( 'Default consent signals', 'datalayer-for-ecommerce-free' ), description: __( 'ad_storage and analytics_storage defaults are not set.', 'datalayer-for-ecommerce-free' ) },
	consent_mechanism: { status: 'success', title: __( 'Consent update mechanism found', 'datalayer-for-ecommerce-free' ), description: __( 'A consent banner is updating consent state on interaction.', 'datalayer-for-ecommerce-free' ) },
	content_ids:       { status: 'success', title: __( 'Product IDs match your catalog', 'datalayer-for-ecommerce-free' ), description: __( 'item_id values match the configured Product Items setting.', 'datalayer-for-ecommerce-free' ) },
	user_info:         { status: 'info', title: __( 'Show user info is disabled', 'datalayer-for-ecommerce-free' ), description: __( 'Enable it in Advanced settings to enrich the purchase event.', 'datalayer-for-ecommerce-free' ) },
	s2s:               { status: 'error', title: __( 'Server-to-Server is not configured', 'datalayer-for-ecommerce-free' ), description: __( 'No container URL was found for the S2S integration.', 'datalayer-for-ecommerce-free' ) },
};

const CheckRow = ( { check } ) => {
	const { color, icon } = STATUS_CONFIG[ check.status ];

	return (
		<div style={ {
			display: 'flex',
			alignItems: 'flex-start',
			gap: '14px',
			padding: '14px 0',
			borderBottom: '1px solid #f0f0f0',
		} }>
			<div style={ {
				flexShrink: 0,
				width: '28px',
				height: '28px',
				borderRadius: '50%',
				background: color,
				color: '#fff',
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center',
				fontWeight: 'bold',
				fontSize: '14px',
				marginTop: '2px',
			} }>
				{ icon }
			</div>
			<div style={ { flex: 1 } }>
				<div style={ { display: 'flex', alignItems: 'baseline', gap: '8px' } }>
					<span style={ {
						fontSize: '11px',
						fontWeight: '600',
						textTransform: 'uppercase',
						letterSpacing: '0.5px',
						color: '#757575',
					} }>
						{ check.category }
					</span>
					<span style={ { fontWeight: '600', color: '#1e1e1e' } }>
						{ check.title }
					</span>
				</div>
				{ check.description && (
					<div style={ { marginTop: '4px', color: '#757575', fontSize: '13px' } }>
						{ check.description }
					</div>
				) }
			</div>
		</div>
	);
};

const SummaryCard = ( { value, label, color } ) => (
	<div style={ {
		flex: 1,
		background: '#fff',
		border: `1px solid ${ color ? color + '66' : '#e0e0e0' }`,
		borderRadius: '4px',
		padding: '16px 20px',
	} }>
		<div style={ {
			fontSize: '32px',
			fontWeight: '700',
			color: color || '#1e1e1e',
			lineHeight: 1.1,
		} }>
			{ value }
		</div>
		<div style={ { marginTop: '4px', color: '#757575', fontSize: '13px' } }>
			{ label }
		</div>
	</div>
);

const CLASSIFICATION_CONFIG = {
	tracked: {
		color: '#00a32a',
		bg: '#edfaef',
		label: __( 'Event fired', 'datalayer-for-ecommerce-free' ),
		hint: __( 'Purchase event fired · Reached GA4', 'datalayer-for-ecommerce-free' ),
	},
	real_failure: {
		color: '#d63638',
		bg: '#fcf0f1',
		label: __( 'No event', 'datalayer-for-ecommerce-free' ),
		hint: __( 'Purchase event not fired · Investigate', 'datalayer-for-ecommerce-free' ),
	},
	fired_consent_denied: {
		color: '#b35c00',
		bg: '#fcf9e8',
		label: __( 'Blocked by consent', 'datalayer-for-ecommerce-free' ),
		hint: __( 'Event fired · Analytics denied · Won\'t reach GA4', 'datalayer-for-ecommerce-free' ),
	},
	unknown: {
		color: '#8c8f94',
		bg: '#f6f7f7',
		label: __( 'No data yet', 'datalayer-for-ecommerce-free' ),
		hint: __( 'No purchase event or consent data recorded for this order yet', 'datalayer-for-ecommerce-free' ),
	},
};

const FILTER_OPTIONS = [
	{ value: 'all',                  label: __( 'All',            'datalayer-for-ecommerce-free' ), color: '#1e1e1e' },
	{ value: 'tracked',              label: __( 'Event fired',    'datalayer-for-ecommerce-free' ), color: '#00a32a' },
	{ value: 'real_failure',         label: __( 'No event',       'datalayer-for-ecommerce-free' ), color: '#d63638' },
	{ value: 'fired_consent_denied', label: __( 'Consent denied', 'datalayer-for-ecommerce-free' ), color: '#b35c00' },
	{ value: 'unknown',              label: __( 'No data yet',    'datalayer-for-ecommerce-free' ), color: '#8c8f94' },
];

const ClassificationBadge = ( { classification } ) => {
	const config = CLASSIFICATION_CONFIG[ classification ];
	if ( ! config ) return null;
	return (
		<span title={ config.hint } style={ {
			display: 'inline-block',
			padding: '2px 8px',
			borderRadius: '3px',
			background: config.bg,
			color: config.color,
			fontWeight: '600',
			fontSize: '12px',
			cursor: 'default',
		} }>
			{ config.label }
		</span>
	);
};

const AnalyticsConsentCell = ( { value } ) => {
	if ( value === null || value === undefined ) {
		return <span style={ { color: '#bbb', fontSize: '13px' } }>—</span>;
	}
	return (
		<span style={ { color: value ? '#757575' : '#b35c00', fontSize: '13px', fontWeight: '600' } }>
			{ value ? '✓' : 'x' }
		</span>
	);
};

const EXAMPLE_ORDERS = [];

const HealthCheck = () => {
	const [ period, setPeriod ] = useState( '7' );
	const [ activeFilter, setActiveFilter ] = useState( 'all' );

	const checkRows = CHECK_ORDER.map( ( key ) => ( {
		id: key,
		category: CHECK_CATEGORIES[ key ],
		...EXAMPLE_CHECKS[ key ],
	} ) );

	const filteredOrders =
		activeFilter === 'all'
			? EXAMPLE_ORDERS
			: EXAMPLE_ORDERS.filter( ( o ) => o.classification === activeFilter );

	const tabTracking = (
		<>
			<div style={ { display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '8px', margin: '16px 0 12px' } }>
				<SelectControl
					value=""
					options={ [
						{ label: __( 'All statuses', 'datalayer-for-ecommerce-free' ), value: '' },
					] }
					onChange={ () => {} }
					__nextHasNoMarginBottom
				/>
				<SelectControl
					value={ period }
					options={ [
						{ label: __( 'Last 7 days', 'datalayer-for-ecommerce-free' ), value: '7' },
						{ label: __( 'Last 30 days', 'datalayer-for-ecommerce-free' ), value: '30' },
						{ label: __( 'Last 90 days', 'datalayer-for-ecommerce-free' ), value: '90' },
					] }
					onChange={ setPeriod }
					__nextHasNoMarginBottom
				/>
			</div>

			<div className="datalayer-health-metrics" style={ { display: 'flex', gap: '12px', marginBottom: '20px' } }>
				<SummaryCard value={ 0 } label={ __( 'WooCommerce orders', 'datalayer-for-ecommerce-free' ) } />
				<SummaryCard value={ 0 } label={ __( 'Purchase events fired', 'datalayer-for-ecommerce-free' ) } />
				<SummaryCard value={ 0 } label={ __( 'Missing events', 'datalayer-for-ecommerce-free' ) } />
				<SummaryCard value={ 0 } label={ __( 'Consent denied', 'datalayer-for-ecommerce-free' ) } />
			</div>

			<div style={ { display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' } }>
				{ FILTER_OPTIONS.map( ( opt ) => {
					const isActive = activeFilter === opt.value;
					return (
						<button
							key={ opt.value }
							onClick={ () => setActiveFilter( opt.value ) }
							style={ {
								padding: '4px 12px',
								borderRadius: '12px',
								border: `1px solid ${ isActive ? opt.color : '#ddd' }`,
								background: isActive ? opt.color : '#fff',
								color: isActive ? '#fff' : '#757575',
								cursor: 'pointer',
								fontSize: '13px',
								fontWeight: isActive ? '600' : '400',
								lineHeight: '1.5',
							} }
						>
							{ opt.label }
						</button>
					);
				} ) }
			</div>

			<table className="wp-list-table widefat fixed striped table-view-list" style={ { marginBottom: '20px' } }>
				<thead>
					<tr>
						<th>{ __( 'Order', 'datalayer-for-ecommerce-free' ) }</th>
						<th>{ __( 'Date', 'datalayer-for-ecommerce-free' ) }</th>
						<th>{ __( 'Value', 'datalayer-for-ecommerce-free' ) }</th>
						<th>{ __( 'Gateway', 'datalayer-for-ecommerce-free' ) }</th>
						<th>{ __( 'Consent mode', 'datalayer-for-ecommerce-free' ) }</th>
						<th>{ __( 'Status', 'datalayer-for-ecommerce-free' ) }</th>
					</tr>
				</thead>
				<tbody>
					{ filteredOrders.length === 0 ? (
						<tr>
							<td colSpan="6" style={ { color: '#757575', fontStyle: 'italic', padding: '16px' } }>
								{ __( 'No orders match this filter.', 'datalayer-for-ecommerce-free' ) }
							</td>
						</tr>
					) : filteredOrders.map( ( order ) => (
						<tr key={ order.id }>
							<td>#{ order.number }</td>
							<td>{ order.date }</td>
							<td>{ order.value }</td>
							<td style={ { color: '#757575', fontSize: '13px' } }>{ order.gateway || '—' }</td>
							<td>
								<AnalyticsConsentCell value={ order.analytics_consent } />
							</td>
							<td>
								<ClassificationBadge classification={ order.classification } />
							</td>
						</tr>
					) ) }
				</tbody>
			</table>
		</>
	);

	const tabDiagnostic = (
		<>
			<div className="datalayer-health-diagnostic" style={ {
				background: '#fff',
				border: '1px solid #e0e0e0',
				borderRadius: '4px',
				padding: '0 20px',
				margin: '16px 0',
			} }>
				{ checkRows.map( ( check ) => (
					<CheckRow key={ check.id } check={ check } />
				) ) }
			</div>
			<div style={ { display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' } }>
				<Button variant="secondary" disabled>
					{ __( 'Verify live', 'datalayer-for-ecommerce-free' ) }
				</Button>
				<span style={ { color: '#757575', fontSize: '13px' } }>
					{ __( 'Opens your homepage and detects GTM, GA4, Meta Pixel, TikTok, Pinterest and Microsoft Ads.', 'datalayer-for-ecommerce-free' ) }
				</span>
			</div>
		</>
	);

	return (
		<div className="my-gutenberg-form">
			<SectionHeader
				title={ __( 'Tracking Health & Diagnostics', 'datalayer-for-ecommerce-free' ) }
			/>
			<div className="form-legend">
				<Tip>
					{ __(
						'Monitor whether your purchase events are reaching the DataLayer and verify your plugin configuration. Use the',
						'datalayer-for-ecommerce-free'
					) }{ ' ' }
					<b>{ __( 'Tracking Health', 'datalayer-for-ecommerce-free' ) }</b>{ ' ' }
					{ __( 'tab to audit orders event by event, and', 'datalayer-for-ecommerce-free' ) }{ ' ' }
					<b>{ __( 'Setup Diagnostic', 'datalayer-for-ecommerce-free' ) }</b>{ ' ' }
					{ __( 'to validate your tracking configuration.', 'datalayer-for-ecommerce-free' ) }
				</Tip>
				<br />
				<br />
			</div>
			<div className='premium-function'>
				<span>
					<ExternalLink href="https://woocommerce.com/products/datalayer-for-woocommerce/" className='link-premium-function'>
						Unlock with Premium
					</ExternalLink>
				</span>
				<TabPanel
					tabs={ [
						{
							name: 'tracking-health',
							title: __( 'Tracking Health', 'datalayer-for-ecommerce-free' ),
						},
						{
							name: 'setup-diagnostic',
							title: __( 'Setup Diagnostic', 'datalayer-for-ecommerce-free' ),
						},
					] }
				>
					{ ( tab ) => tab.name === 'tracking-health' ? tabTracking : tabDiagnostic }
				</TabPanel>
			</div>
		</div>
	);
};

export default HealthCheck;