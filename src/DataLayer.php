<?php
/**
 * DataLayer Init
 *
 * @version 1.0.1
 * @package 'datalayer'
 */

namespace DatalayerForWoocommerceFree;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! class_exists( 'DataLayer' ) ) :
	/**
	 * Class DataLayer
	 */
	class DataLayer {

		/**
		 * Verify if DataLayer is UA option
		 *
		 * @name 'is_data_layer_ua'
		 */
		public static function is_data_layer_ua() {
			$options = get_option( 'options_tracking_option_free' );
			if ( isset( $options['data_layer_google_tag_manager_enhanced_ecommerce'] ) ) {
				if ( $options['data_layer_google_tag_manager_enhanced_ecommerce'] ) {
					return true;
				}
			}
			return false;
		}

		/**
		 * Verify if DataLayer is GA4 option
		 *
		 * @name 'is_data_layer_ga4'
		 */
		public static function is_data_layer_ga4() {
			$options = get_option( 'options_tracking_option_free' );
			if ( isset( $options['data_layer_google_tag_manager_ecommerce_ga4'] ) ) {
				if ( $options['data_layer_google_tag_manager_ecommerce_ga4'] ) {
					return true;
				}
			}
			return false;
		}

		/**
		 * Generate_event_id_datalayer
		 *
		 * @name 'generate_event_id_datalayer'
		 * @return string
		 */
		public static function generate_event_id_datalayer() {
			$pool = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';

			return substr( str_shuffle( str_repeat( $pool, 10 ) ), 0, 10 );
		}

		/**
		 * Get_woocommerce_tax_display_shop.
		 *
		 * @name 'get_woocommerce_tax_display_shop'
		 */
		public static function get_woocommerce_tax_display_shop() {
			return get_option( 'woocommerce_tax_display_shop' ) === 'incl';
		}

		/**
		 * Get_related_product_show.
		 *
		 * @name 'get_related_product_show'
		 */
		public static function get_related_product_show() {
			$options = get_option( 'options_tracking_option_free' );
			if ( isset( $options['data_layer_google_tag_manager_related_product_show'] ) ) {
				if ( $options['data_layer_google_tag_manager_related_product_show'] ) {
					return true;
				}
				return false;
			}
			return false;
		}

		/**
		 * Get_purchase_value_without_tax.
		 *
		 * @name 'get_purchase_value_without_tax'
		 */
		public static function get_purchase_value_without_tax(): bool {
			$options = get_option( 'options_tracking_option_free' );
			return ! empty( $options['data_layer_google_tag_manager_purchase_value_without_tax'] );
		}

		/**
		 * Whether the purchase value leaves out shipping ("Purchase value without shipping").
		 *
		 * @name 'get_purchase_value_without_shipping'
		 */
		public static function get_purchase_value_without_shipping(): bool {
			$options = get_option( 'options_tracking_option_free' );
			return ! empty( $options['data_layer_google_tag_manager_purchase_value_without_shipping'] );
		}

		/**
		 * The purchase event value: the order total, without the taxes and/or the shipping when
		 * those options are on. Fees stay in.
		 *
		 * @param \WC_Order $order Order.
		 * @name 'get_purchase_value'
		 */
		public static function get_purchase_value( \WC_Order $order ): float {
			$value = (float) $order->get_total();

			$without_tax = self::get_purchase_value_without_tax();
			if ( $without_tax ) {
				$value -= (float) $order->get_total_tax();
			}

			if ( self::get_purchase_value_without_shipping() ) {
				$value -= (float) $order->get_shipping_total();
				// With the taxes still in the value, the shipping goes out with its own tax.
				if ( ! $without_tax ) {
					$value -= (float) $order->get_shipping_tax();
				}
			}

			// Subtracting floats leaves noise like 189.07999999999998.
			return round( $value, wc_get_price_decimals() );
		}

	}
endif;
