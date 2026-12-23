<?php
/**
 * User Init
 *
 * @version 1.0.1
 * @package 'datalayer'
 */

namespace DatalayerForWoocommerceFree\User;

use DatalayerForWoocommerceFree\DataLayer;
use DatalayerForWoocommerceFree\JsScriptManager\JsScriptInjector;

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

		/**
		 * Init constructor.
		 */
		public function __construct( $user = null ) {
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
			return ! empty( $options['data_layer_google_tag_manager_show_user_info'] );
		}

		/**
		 * GetPhoneNumberE164.
		 *
		 * @param string $phone_number Raw phone as typed by the customer.
		 * @param string $country      ISO country of the phone (billing). Falls back to the shipping country.
		 */
		public function getPhoneNumberE164( $phone_number, $country = '' ) {
			$phone_number = trim( preg_replace( '/\(0\)/', '', (string) $phone_number ) );
			$digits       = preg_replace( '/\D/', '', $phone_number );

			if ( '' === $digits ) {
				return '';
			}

			if ( 0 === strpos( $phone_number, '+' ) ) {
				$phone_number = '+' . $digits;
			} elseif ( 0 === strpos( $phone_number, '00' ) ) {
				$phone_number = '+' . substr( $digits, 2 );
			} else {
				if ( '' === $country && WC()->customer ) {
					$country = WC()->customer->get_shipping_country();
				}

				$country_code = '' === $country ? '' : str_replace( '+', '', WC()->countries->get_country_calling_code( $country ) );

				if ( '' === $country_code ) {
					return '';
				}

				$digits = preg_replace( '/^' . preg_quote( $country_code, '/' ) . '/', '', $digits );

				if ( 'IT' !== $country ) {
					$digits = preg_replace( '/^0/', '', $digits );
				}

				$phone_number = '+' . $country_code . $digits;
			}

			return preg_replace( '/(\+972)0/', '$1', $phone_number );
		}
	}
endif;
