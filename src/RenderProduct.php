<?php
/**
 * RenderProduct Init
 *
 * @version 1.0.1
 * @package 'datalayer'
 */

namespace DatalayerForWoocommerceFree;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! class_exists( 'RenderProduct' ) ) :
	/**
	 * Class RenderProduct
	 */
	class RenderProduct {

		/**
		 * Measuring product detail e product related
		 *
		 * @param object $product    Product.
		 * @param array  $products_related   Product Related.
		 * @name 'mount_measuring_views_of_product_details_data_layer'
		 */
		public static function mount_measuring_views_of_product_details_data_layer( $product, $products_related ) {

			$event_id                    = DataLayer::generate_event_id_datalayer();
			$data_layer_ua               = DataLayer::is_data_layer_ua();
			$data_layer_ga4              = DataLayer::is_data_layer_ga4();
			$currency_code               = get_option( 'woocommerce_currency' );

			$category_ids = $product->get_category_ids();
			$category     = '';
			if ( isset( $category_ids[0] ) ) {
				$category = get_the_category_by_ID( $category_ids[0] );
			}

			if ( $data_layer_ua ) {
				$impressions_related = array();
				$count               = 1;
				foreach ( $products_related as $product_related ) :
					$category_ids_related = $product_related->get_category_ids();
					$category_related     = '';
					if ( isset( $category_ids_related[0] ) ) {
						$category_related = get_the_category_by_ID( $category_ids_related[0] );
					}
					$impressions_related[] = array(
						'name'     => $product_related->get_name(),
						'id'       => $product_related->get_id(),
						'sku'      => $product_related->get_sku(),
						'price'    => $product_related->get_price(),
						/** 'brand'=>$product->, */
						'category' => $category_related,
						/** 'variant'=>$variant, */
						'list'     => 'Related Products',
						'position' => $count,
					);
					$count++;
				endforeach;

				$data_layer = array(
					'event_id'  => $event_id,
					'ecommerce' => array(
						'currencyCode' => $currency_code,
						'detail'       => array(
							'products' => array(
								'name'     => $product->get_name(),
								'id'       => $product->get_id(),
								'sku'      => $product->get_sku(),
								'price'    => (float) $product->get_price(),
								'category' => $category,
								/** 'variant'=>$variant, */
							),
						),
						'impressions'  => $impressions_related,
					),
				);
			}
			if ( $data_layer_ga4 ) {
				$data_layer = array(
					'event'     => 'view_item',
					'event_id'  => $event_id,
					'ecommerce' => array(
						'currency' => $currency_code,
						'items'    => array(
							array(
								'item_name'     => $product->get_name(),
								'item_id'       => $product->get_id(),
								'price'         => (float) $product->get_price(),
								'item_category' => $category,
								'quantity'      => 1,
								/** 'item_variant': Gray, */
							),
						),
					),
				);
			}

			DataLayer::push_to_data_layer_sleep( $data_layer );

		}

	}
endif;
