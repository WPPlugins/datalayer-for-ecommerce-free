<?php
/**
 * RenderCheckout Init
 *
 * @version 1.0.1
 * @package 'datalayer'
 */

namespace DatalayerForWoocommerceFree;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! class_exists( 'RenderCheckout' ) ) :

	/**
	 * Class RenderCheckout
	 */
	class RenderCheckout {

		/**
		 * Measuring Checkout Step Transaction
		 *
		 * @param int $order_id     Get global Transaction.
		 * @name 'measuring_checkout_purchase_data_layer'
		 */
		public static function measuring_checkout_purchase_data_layer( $order_id ) {
			$order = wc_get_order( $order_id );

			$transaction_total    = $order->get_total();
			$transaction_tax      = $order->get_total_tax();
			$transaction_shipping = $order->get_shipping_total();

			$email        = $order->get_billing_email();
			$phone_number = $order->get_billing_phone();
			$first_name   = $order->get_billing_first_name();
			$last_name    = $order->get_billing_last_name();
			$street       = $order->get_billing_address_1();
			$city         = $order->get_billing_city();
			$region       = $order->get_billing_state();
			$postal_code  = $order->get_billing_postcode();
			$country      = $order->get_billing_country();

			$transaction_id = $order->get_order_number();

			$visitor_contact_info = array(
				'email' => $email,
				'phone_number' => $phone_number,
				'address' => array(
					'first_name' => $first_name,
					'last_name' => $last_name,
					'street' => $street,
					'city' => $city,
					'region' => $region,
					'postal_code' => $postal_code,
					'country' => $country
				)
			);

			$status = $order->get_status();

			$coupons = $order->get_coupon_codes();
			$coupon  = '';
			if ( is_array( $coupons ) ) {
				foreach ( $coupons as $item ) {
					$coupon = $item;
				}
			}

			$event_id                    = DataLayer::generate_event_id_datalayer();
			$data_layer_ua               = DataLayer::is_data_layer_ua();
			$data_layer_ga4              = DataLayer::is_data_layer_ga4();
			$currency_code               = get_option( 'woocommerce_currency' );
			$product_data                = array();

			foreach ( $order->get_items() as $item ) {

				$variant = '';
				if ( $item->get_variation_id() !== '0' ) {
					$product_variable = new \WC_Product_Variation($item->get_variation_id());
					$variations_data  = $product_variable->get_attributes();
					if ( is_array($variations_data) && ! empty($variations_data) ) {
						foreach ( $variations_data as $variation_data ) {
							if ( end($variations_data) === $variation_data ) {
								$variant .= $variation_data;
							} else {
								$variant .= $variation_data . ',';
							}
						}
					}
				}
				$sku   = $item->get_product_id();
				$price = $order->get_item_total($item);

				$product_categories = get_the_terms($sku, 'product_cat');
				if ( ( is_array($product_categories) ) && ( count($product_categories) > 0 ) ) {
					$product_cat = array_pop($product_categories);
					$product_cat = $product_cat->name;
				} else {
					$product_cat = '';
				}

				if ( $data_layer_ua ) {
					$product_data[] = array(
						'name'     => $item['name'],
						'id'       => $sku,
						'price'    => (float) $price,
						'category' => $product_cat,
						'variant' => $variant,
						'quantity' => $item['qty'],
					);
				}
				if ( $data_layer_ga4 ) {
					$product_data[] = array(
						'item_name'     => $item['name'],
						'item_id'       => $sku,
						'price'         => (float) $price,
						'item_category' => $product_cat,
						'item_variant'   => $variant,
						'quantity'      => (float) $item['qty'],
					);
				}
			}

			if ( $data_layer_ua ) {
				$data_layer = array(
					'event_id'         => $event_id,
					'ecommerce'          => array(
						'currencyCode' => $currency_code,
						'purchase'     => array(
							'actionField' => array(
								'id'          => $transaction_id,
								'affiliation' => 'Online Store',
								'revenue'     => $transaction_total,
								'tax'         => $transaction_tax,
								'shipping'    => $transaction_shipping,
								'coupon'      => $coupon,
							),
							'products'    => $product_data,
							'status'      => $status,
						),
					),
					'visitorContactInfo' => $visitor_contact_info,
				);
			}
			if ( $data_layer_ga4 ) {
				$data_layer = array(
					'event'              => 'purchase',
					'event_id'           => $event_id,
					'ecommerce'          => array(
						'currency'       => $currency_code,
						'transaction_id' => $transaction_id,
						'affiliation'    => 'Online Store',
						'value'          => (float) $transaction_total,
						'tax'            => (float) $transaction_tax,
						'shipping'       => (float) $transaction_shipping,
						'coupon'         => $coupon,
						'items'          => $product_data,
						'status'         => $status,
					),
					'visitorContactInfo' => $visitor_contact_info,
				);
			}

			DataLayer::push_to_data_layer_sleep( $data_layer );

		}

	}
endif;
