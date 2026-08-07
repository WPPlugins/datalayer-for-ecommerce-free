import { Card, CardBody, Popover, DatePicker, Button, Icon } from '@wordpress/components';
import { SelectControl } from '@woocommerce/components';
import { __ } from '@wordpress/i18n';
import { useState } from '@wordpress/element';
import { calendar, trash } from '@wordpress/icons';

const FunnelDashboard = () => {
	const [stats] = useState({
		view_item: 1000,
		view_cart: 420,
		begin_checkout: 260,
		purchase: 95,
	});

	const formatDate = (date) => {
		if (!date) return '';

		const d = date instanceof Date ? date : new Date(date);
		if (isNaN(d)) return '';

		return d.toLocaleDateString('en-US', {
			month: 'short',
			day: 'numeric',
			year: 'numeric',
		});
	};


	const today = new Date();
	const sevenDaysAgo = new Date();
	sevenDaysAgo.setDate(today.getDate() - 7);

	const [isStartOpen, setIsStartOpen] = useState(false);
	const [isEndOpen, setIsEndOpen] = useState(false);

	const [startDate, setStartDate] = useState(formatDate(sevenDaysAgo));
	const [endDate, setEndDate] = useState(formatDate(today));

	const [products] = useState([]);
	const [selectedProduct, setSelectedProduct] = useState(null);

	const funnelSteps = [
		{ label: __( 'View Item', 'datalayer-for-ecommerce-free' ), value: stats.view_item, color: '#0098ff' },
		{ label: __( 'View Cart', 'datalayer-for-ecommerce-free' ), value: stats.view_cart, color: '#0098ff' },
		{ label: __( 'Begin Checkout', 'datalayer-for-ecommerce-free' ), value: stats.begin_checkout, color: '#0098ff' },
		{ label: __( 'Purchase', 'datalayer-for-ecommerce-free' ), value: stats.purchase, color: '#0098ff' }
	];

	const maxValue = Math.max(...funnelSteps.map(step => step.value));

	return (
		<div className='funnel-dashboard'>
			<div className='funnel-dashboard-controls'>
				<div className='funnel-dashboard-controls-date'>
					<h3>{__('Date', 'datalayer-for-ecommerce-free')}</h3>
					<div className='funnel-dashboard-calendars'>
						<div className='funnel-dashboard-calendars-icon'>
							<Icon icon={ calendar } size={20}/>
						</div>

						{/* Start Date */}
						<div className='funnel-dashboard-calendars-start'>
							<Button
								variant='secondary'
								disabled
								onClick={() => setIsStartOpen(!isStartOpen)}
							>
								{formatDate(startDate)}
							</Button>
							{isStartOpen && (
								<Popover position='bottom center' onClose={() => setIsStartOpen(false)}>
									<DatePicker
										currentDate={startDate}
										onChange={(date) => {
											const formattedDate = date.includes('T') ? date.split('T')[0] : date;
											setStartDate(formattedDate);
											setIsStartOpen(false);
										}}
										__experimentalShowTime={false}
									/>
								</Popover>
							)}
						</div>

						{/* End Date */}
						<div className='funnel-dashboard-calendars-end'>
							<Button
								variant='secondary'
c								disabled
								onClick={() => setIsEndOpen(!isEndOpen)}
							>
								{formatDate(endDate)}
							</Button>
							{isEndOpen && (
								<Popover position='bottom center' onClose={() => setIsEndOpen(false)}>
									<DatePicker
										currentDate={endDate}
										onChange={(date) => {
											const formattedDate = date.includes('T') ? date.split('T')[0] : date;
											setEndDate(formattedDate);
											setIsEndOpen(false);
										}}
										__experimentalShowTime={false}
									/>
								</Popover>
							)}
						</div>
					</div>
				</div>

				<div className='funnel-dashboard-controls-date'>
					<h3>{__('Filter', 'datalayer-for-ecommerce-free')}</h3>
					<div className='funnel-dashboard-filters'>
						<div className='funnel-dashboard-filters-product'>
							<SelectControl
								label={__('Filter by Product', 'datalayer-for-ecommerce-free')}
								help={__('Select the product to filter the funnel', 'datalayer-for-ecommerce-free')}
								selected={ selectedProduct }
								onChange={(newValue) => setSelectedProduct(newValue || null)}
								options={products.map((p) => ({ key: p.id, label: p.name, value: {id: p.id} }))}
								isSearchable
								multiple={ false }
								showClearButton={ true }
								hideBeforeSearch={ true }
								staticList={ false }
								disabled
							/>
							<div className='funnel-dashboard-filters-product-clear'>
								<Icon icon={ trash } size={25} title={__('Clear selection', 'datalayer-for-ecommerce-free')}/>
							</div>
						</div>
					</div>
				</div>
			</div>

			{stats.view_item <= 0 ? (
				<p style={{ marginTop: '40px', color: '#555' }}>
					{__('No data available for the selected period.', 'datalayer-for-ecommerce-free')}
				</p>
			) : (
				<>
					<div className='funnel-dashboard-stats'>
						<h3>{__('Purchase journey', 'datalayer-for-ecommerce-free')}</h3>
						{/* Funil visual estilo GA4 */}
						<div className='funnel-dashboard-funnel'>
							{funnelSteps.map((step, index) => {
								const heightPercent = maxValue > 0 ? (step.value / maxValue) * 100 : 0;

								let dropOffPercent = null;
								if (index > 0) {
									const prevValue = funnelSteps[index - 1].value;
									dropOffPercent = prevValue > 0 ? ((prevValue - step.value) / prevValue) * 100 : 0;
								}

								return (
									<div key={index} className='funnel-dashboard-funnel-item' style={{ height: '400px' }}>
										<div className='funnel-dashboard-funnel-item-header'>
											<div className='funnel-dashboard-funnel-item-header-sequence'>
												Step {index + 1}
											</div>
											<div className='funnel-dashboard-funnel-item-header-label'>
												{step.label}
											</div>
											<div className='funnel-dashboard-funnel-item-header-value'>
												{step.value.toLocaleString()}
											</div>
										</div>
										<div className='funnel-dashboard-funnel-item-bar' style={{ height: '400px' }}>
											<div className='funnel-dashboard-funnel-bar' style={{ height: `${heightPercent}%` }}>
												<div className='funnel-step-bar' style={{
													background: step.color,
												}}></div>
											</div>
										</div>
										<div className='funnel-dashboard-funnel-item-footer'>
											{dropOffPercent !== null ? (
												<>
									<span className='funnel-step-percent-legend'>
										Abandonment rate
									</span>
													<span className='funnel-step-percent'>
										-{dropOffPercent.toFixed(1)}%
									</span>
												</>
											) : (
												<>
													<span className='funnel-step-percent-legend empty'></span>
													<div className='funnel-step-percent empty'></div>
												</>
											)}
										</div>
									</div>
								);
							})}
						</div>
					</div>
				</>
			)}
		</div>
	);
};

export default FunnelDashboard;
