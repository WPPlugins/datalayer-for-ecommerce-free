<?php
/**
 * RenderUser Init
 *
 * @version 1.0.1
 * @package 'datalayer'
 */

namespace DatalayerForWoocommerceFree;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! class_exists( 'RenderUser' ) ) :
	/**
	 * Class RenderUser
	 */
	class RenderUser {
		/**
		 * Show_user_info.
		 *
		 * @name 'show_user_info'
		 */
		public static function show_user_info() {
			$options = get_option( 'tracking_option_pro' );
			if ( isset( $options['data_layer_google_tag_manager_show_user_info'] ) ) {
				if ( 'No' === $options['data_layer_google_tag_manager_show_user_info'] ) {
					return 'No';
				}
				return 'Yes';
			}
			return 'Yes';
		}
	}
endif;
