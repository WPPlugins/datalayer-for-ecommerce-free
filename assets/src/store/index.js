/**
 * External dependencies
 */
import apiFetch from '@wordpress/api-fetch';
import { createReduxStore, register } from '@wordpress/data';

const DEFAULT_STATE = {
	tracking_google_tag_manager: '',
	data_layer_google_tag_manager_enhanced_ecommerce: false,
	data_layer_google_tag_manager_ecommerce_ga4: false,
	data_layer_google_tag_manager_show_user_info: false,
	data_layer_google_tag_manager_related_product_show: false,
};

const actions = {
	initSettings( settings ) {
		// console.log('actions initSettings',settings);
		return {
			type: 'STATE_FROM_DATABASE',
			payload: {
				...settings,
			},
		};
	},
	*saveSettings( settings, currentState ) {
		const combinedState = {
			...DEFAULT_STATE,
			...currentState,
			...settings,
		};
		try {
			yield actions.saveSettingsToDatabase( combinedState );
			return {
				type: 'SAVE_SETTINGS',
				payload: combinedState,
			};
		} catch ( error ) {
			throw error;
		}
	},
	saveSettingsToDatabase( state ) {
		return {
			type: 'SAVE_SETTINGS_TO_DATABASE',
			payload: state,
		};
	},
};

const reducer = ( state = DEFAULT_STATE, action ) => {
	switch ( action.type ) {
		case 'STATE_FROM_DATABASE':
			// console.log('reducer STATE_FROM_DATABASE',action.payload);
			return {
				...state,
				...action.payload,
			};
		case 'SAVE_SETTINGS':
			// console.log('reducer SAVE_SETTINGS',state);
			return {
				...state,
				...action.payload,
			};
		case 'SAVE_SETTINGS_TO_DATABASE':
			// console.log('reducer SAVE_SETTINGS_TO_DATABASE', action.payload);
			return state;
		default:
			return state;
	}
};

const selectors = {
	getState( state ) {
		return {
			...DEFAULT_STATE,
			...state,
		};
	},
	getSettings( state ) {
		const { ...settings } = state;
		// console.log('selectors',settings);
		return settings;
	},
	getEcommerceData( state ) {
		const {
			data_layer_google_tag_manager_purchase_only_once,
			data_layer_google_tag_manager_show_user_info,
			data_layer_google_tag_manager_javascript_events,
		} = state;

		return {
			data_layer_google_tag_manager_purchase_only_once,
			data_layer_google_tag_manager_show_user_info,
			data_layer_google_tag_manager_javascript_events,
		};
	},
};

const resolvers = {
	getSettings() {
		return async ( { dispatch } ) => {
			const settings = await apiFetch( { path: '/wp/v2/settings' } );
			// console.log('resolvers getSettings',settings['options_tracking_option_free']);
			dispatch.initSettings( settings.options_tracking_option_free );
		};
	},
};

const controls = {
	async SAVE_SETTINGS_TO_DATABASE( state ) {
		try {
			const settings = await apiFetch( { path: '/wp/v2/settings' } );

			if ( settings && settings.options_tracking_option_free ) {
				await apiFetch( {
					path: '/wp/v2/settings',
					method: 'PUT',
					body: JSON.stringify( {
						options_tracking_option_free: state.payload,
					} ),
				} );
				// console.log('State saved to the database', settings);
				return state;
			}
			// console.log('options_tracking_option_free not found in settings');
			throw 'error';
		} catch ( error ) {
			// console.error('Error saving state to the database:', error);
			throw error;
		}
	},
};

const store = createReduxStore( 'shop-datalayer-for-ecommerce-free', {
	reducer,
	actions,
	selectors,
	resolvers,
	controls,
} );

register( store );
