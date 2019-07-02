<?php
define('WP_CACHE', true); // Added by WP Rocket

// BEGIN iThemes Security - Do not modify or remove this line
// iThemes Security Config Details: 2
define( 'DISALLOW_FILE_EDIT', true ); // Disable File Editor - Security > Settings > WordPress Tweaks > File Editor
// END iThemes Security - Do not modify or remove this line

/**
 * The base configuration for WordPress
 *
 * The wp-config.php creation script uses this file during the
 * installation. You don't have to use the web site, you can
 * copy this file to "wp-config.php" and fill in the values.
 *
 * This file contains the following configurations:
 *
 * * MySQL settings
 * * Secret keys
 * * Database table prefix
 * * ABSPATH
 *
 * @link https://codex.wordpress.org/Editing_wp-config.php
 *
 * @package WordPress
 */

// ** MySQL settings - You can get this info from your web host ** //
/** The name of the database for WordPress */
define( 'DB_NAME', 'jmontelus' );

/** MySQL database username */
define( 'DB_USER', 'jmontelus' );

/** MySQL database password */
define( 'DB_PASSWORD', 'localwordpress' );

/** MySQL hostname */
define( 'DB_HOST', 'localhost' );

/** Database Charset to use in creating database tables. */
define( 'DB_CHARSET', 'utf8mb4' );

/** The Database Collate type. Don't change this if in doubt. */
define( 'DB_COLLATE', '' );

/**#@+
 * Authentication Unique Keys and Salts.
 *
 * Change these to different unique phrases!
 * You can generate these using the {@link https://api.wordpress.org/secret-key/1.1/salt/ WordPress.org secret-key service}
 * You can change these at any point in time to invalidate all existing cookies. This will force all users to have to log in again.
 *
 * @since 2.6.0
 */
define( 'AUTH_KEY',         '?s^z;cGn3}6!KKPk|n ;5rv:{q,H7&6slBb1Z4Kls vOuSf3GwB}EKrMp&Hc~3?E' );
define( 'SECURE_AUTH_KEY',  '+n>_qAQSUQJy(!9! SLw-`GT8:atmhF{O!Wc:Kx9I2PQ`)xBZgE@e-nu)4c`8XRP' );
define( 'LOGGED_IN_KEY',    '%W~&%5M/(TNWGtF%)2:]x[?5ft6y2 ![(C3i>BKt-fo,-eyR_|e-<?TC{EM$DK%Y' );
define( 'NONCE_KEY',        'SA3l dopy*WNV)8`O; FOp6Nl!kU,JoCy_{ayVRJx!}`)}>`F)T$ZUhtUU^Pb_{}' );
define( 'AUTH_SALT',        'azc^1b$g-SIL&8!C =QM0UQgz/!89r?mHvLwg^hH5cW:vPb@/(K@Y.s5<#rJVH&|' );
define( 'SECURE_AUTH_SALT', ';abVLCQag~ps+Viod*R.-dr1=&oOsaMZn+r,s@6M38odVvC@bHk>BOP1{5M(7M7Y' );
define( 'LOGGED_IN_SALT',   'gpdbA>);Vb_/(R>rTsc54d=oP|eqUY[soLDV]}`bdac.c%V5i$yYwNe#F*1e4P]E' );
define( 'NONCE_SALT',       'y)&L:iE<hjzR([T}EGj.@aPNC-i},g3$Qulw=ey0P/!by$RikLY3d`x]Hw6^[eQe' );

/**#@-*/

/**
 * WordPress Database Table prefix.
 *
 * You can have multiple installations in one database if you give each
 * a unique prefix. Only numbers, letters, and underscores please!
 */
$table_prefix = 'wp_';

/**
 * For developers: WordPress debugging mode.
 *
 * Change this to true to enable the display of notices during development.
 * It is strongly recommended that plugin and theme developers use WP_DEBUG
 * in their development environments.
 *
 * For information on other constants that can be used for debugging,
 * visit the Codex.
 *
 * @link https://codex.wordpress.org/Debugging_in_WordPress
 */
define( 'WP_DEBUG', false );

/* That's all, stop editing! Happy publishing. */

/** Absolute path to the WordPress directory. */
if ( ! defined( 'ABSPATH' ) ) {
	define( 'ABSPATH', dirname( __FILE__ ) . '/' );
}

/** Sets up WordPress vars and included files. */
require_once( ABSPATH . 'wp-settings.php' );
