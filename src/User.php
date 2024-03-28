<?php
/**
 * User Init
 *
 * @version 1.0.1
 * @package 'datalayer'
 */

namespace DatalayerForWoocommerceFree;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! class_exists( 'User' ) ) :
	/**
	 * Class User
	 */
	class User {

		/**
		 * User
		 *
		 * @var object $user User.
		 */
		public $user;

		public function __construct($user = null) {
			if ($user) {
				$this->user = $user;
			}
		}

		/**
		 * Show_user_info.
		 *
		 * @name 'show_user_info'
		 */
		public function show_user_info() {
			$options = get_option( 'options_tracking_option_free' );
			return $options['data_layer_google_tag_manager_show_user_info'];
		}
	}
endif;
