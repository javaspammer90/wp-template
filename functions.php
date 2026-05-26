<?php
/**
 * Husada Theme Functions
 */

if (!defined('ABSPATH')) {
    exit; // Exit if accessed directly
}

// Add theme support
function husada_theme_setup() {
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
}
add_action('after_setup_theme', 'husada_theme_setup');

// Enqueue Vite/React assets
function husada_enqueue_assets() {
    $theme_dir = get_template_directory();
    $theme_uri = get_template_directory_uri();
    $manifest_path = $theme_dir . '/dist/.vite/manifest.json';
    
    if (file_exists($manifest_path)) {
        // PRODUCTION MODE
        $manifest = json_decode(file_get_contents($manifest_path), true);
        
        // Enqueue Main JS from manifest
        if (isset($manifest['index.html']['file'])) {
            $js_file = $manifest['index.html']['file'];
            wp_enqueue_script(
                'husada-react-app',
                $theme_uri . '/dist/' . $js_file,
                array(),
                null,
                true
            );
            
            // Add type="module" to script tag (required for Vite output)
            add_filter('script_loader_tag', function($tag, $handle, $src) {
                if ('husada-react-app' !== $handle) {
                    return $tag;
                }
                return '<script type="module" src="' . esc_url($src) . '" id="husada-react-app-js"></script>';
            }, 10, 3);
        }
        
        // Enqueue Main CSS from manifest
        if (isset($manifest['index.html']['css'])) {
            foreach ($manifest['index.html']['css'] as $key => $css_file) {
                wp_enqueue_style(
                    'husada-react-style-' . $key,
                    $theme_uri . '/dist/' . $css_file,
                    array(),
                    null
                );
            }
        }
    } else {
        // DEVELOPMENT MODE (Assumes Vite dev server is running on localhost:5173)
        wp_enqueue_script(
            'vite-client',
            'http://localhost:5173/@vite/client',
            array(),
            null,
            true
        );
        
        wp_enqueue_script(
            'husada-react-app-dev',
            'http://localhost:5173/src/main.tsx',
            array('vite-client'),
            null,
            true
        );
        
        add_filter('script_loader_tag', function($tag, $handle, $src) {
            if (!in_array($handle, array('vite-client', 'husada-react-app-dev'), true)) {
                return $tag;
            }
            return '<script type="module" src="' . esc_url($src) . '"></script>';
        }, 10, 3);
    }

    // Pass REST URL and nonce to React frontend
    wp_localize_script(
        file_exists($manifest_path) ? 'husada-react-app' : 'husada-react-app-dev',
        'wpApiSettings',
        array(
            'root' => esc_url_raw(rest_url()),
            'nonce' => wp_create_nonce('wp_rest'),
            'theme_uri' => get_template_directory_uri()
        )
    );
}
add_action('wp_enqueue_scripts', 'husada_enqueue_assets');

// CLIENT-SIDE ROUTING: Catch all front-end routes and redirect them to index.php (so React Router can handle them)
function husada_spa_redirects() {
    // Only redirect if it's not admin panel, not a REST API request, and not wp-login.php
    if (is_admin() || (defined('REST_REQUEST') && REST_REQUEST) || in_array($GLOBALS['pagenow'], array('wp-login.php', 'wp-register.php'))) {
        return;
    }
    
    // Serve our index.php theme file for all other routes
    include get_template_directory() . '/index.php';
    exit;
}
add_action('template_redirect', 'husada_spa_redirects');

// ==========================================
// DIGIFLAZZ INTEGRATION VIA WORDPRESS REST API
// ==========================================

// Constants for Digiflazz (in production, load these from wp-config.php or WordPress option table)
if (!defined('DIGIFLAZZ_USERNAME')) {
    define('DIGIFLAZZ_USERNAME', 'husadadev'); // Silakan sesuaikan username Digiflazz Anda
}
if (!defined('DIGIFLAZZ_API_KEY')) {
    define('DIGIFLAZZ_API_KEY', 'dev-key-xxxxxxxxxxxxxxxxxx'); // Silakan sesuaikan API Key Digiflazz Anda
}
if (!defined('DIGIFLAZZ_API_URL')) {
    define('DIGIFLAZZ_API_URL', 'https://api.digiflazz.com/v1');
}

// Register custom REST API Routes
function husada_register_rest_routes() {
    register_rest_route('husada/v1', '/ppob/balance', array(
        'methods' => 'GET',
        'callback' => 'husada_get_digiflazz_balance',
        'permission_callback' => '__return_true' // Anda bisa membatasi ini hanya untuk user terautentikasi kelak
    ));

    register_rest_route('husada/v1', '/ppob/price-list', array(
        'methods' => 'POST',
        'callback' => 'husada_get_digiflazz_price_list',
        'permission_callback' => '__return_true'
    ));

    register_rest_route('husada/v1', '/ppob/transaction', array(
        'methods' => 'POST',
        'callback' => 'husada_create_digiflazz_transaction',
        'permission_callback' => '__return_true'
    ));
}
add_action('rest_api_init', 'husada_register_rest_routes');

// Helper function to send request to Digiflazz API
function husada_send_digiflazz_request($endpoint, $data = array()) {
    $username = DIGIFLAZZ_USERNAME;
    $api_key = DIGIFLAZZ_API_KEY;
    
    // Generate signature for security
    // Signature pattern for Digiflazz usually: md5(username + api_key + "depo" or "pricelist" or ref_id)
    $cmd = isset($data['cmd']) ? $data['cmd'] : '';
    $ref_id = isset($data['ref_id']) ? $data['ref_id'] : '';
    
    if ($cmd === 'depo') {
        $sign = md5($username . $api_key . 'depo');
    } elseif ($cmd === 'prepaid' || $cmd === 'postpaid') {
        $sign = md5($username . $api_key . 'pricelist');
    } elseif (!empty($ref_id)) {
        $sign = md5($username . $api_key . $ref_id);
    } else {
        $sign = md5($username . $api_key . 'depo');
    }
    
    $payload = array_merge(array(
        'username' => $username,
        'sign' => $sign
    ), $data);
    
    $response = wp_remote_post(DIGIFLAZZ_API_URL . $endpoint, array(
        'headers' => array('Content-Type' => 'application/json'),
        'body' => json_encode($payload),
        'timeout' => 30
    ));
    
    if (is_wp_error($response)) {
        return array(
            'status' => false,
            'message' => $response->get_error_message()
        );
    }
    
    return json_decode(wp_remote_retrieve_body($response), true);
}

// 1. Callback: Get Balance
function husada_get_digiflazz_balance($request) {
    $result = husada_send_digiflazz_request('/depo', array(
        'cmd' => 'depo'
    ));
    
    if (isset($result['data'])) {
        return new WP_REST_Response($result['data'], 200);
    }
    
    return new WP_REST_Response(array('message' => 'Gagal mengambil data saldo', 'raw' => $result), 400);
}

// 2. Callback: Get Price List
function husada_get_digiflazz_price_list($request) {
    $params = $request->get_json_params();
    $cmd = isset($params['cmd']) ? $params['cmd'] : 'prepaid'; // prepaid atau postpaid
    $code = isset($params['code']) ? $params['code'] : '';
    
    $data = array(
        'cmd' => $cmd
    );
    
    if (!empty($code)) {
        $data['code'] = $code;
    }
    
    $result = husada_send_digiflazz_request('/price-list', $data);
    
    if (isset($result['data'])) {
        return new WP_REST_Response($result['data'], 200);
    }
    
    return new WP_REST_Response(array('message' => 'Gagal mengambil daftar harga', 'raw' => $result), 400);
}

// 3. Callback: Create Transaction
function husada_create_digiflazz_transaction($request) {
    $params = $request->get_json_params();
    
    $buyer_sku_code = isset($params['buyer_sku_code']) ? $params['buyer_sku_code'] : '';
    $customer_no = isset($params['customer_no']) ? $params['customer_no'] : '';
    $ref_id = isset($params['ref_id']) ? $params['ref_id'] : 'TX' . time() . rand(100, 999);
    
    if (empty($buyer_sku_code) || empty($customer_no)) {
        return new WP_REST_Response(array('message' => 'buyer_sku_code dan customer_no wajib diisi'), 400);
    }
    
    $data = array(
        'buyer_sku_code' => $buyer_sku_code,
        'customer_no' => $customer_no,
        'ref_id' => $ref_id
    );
    
    $result = husada_send_digiflazz_request('/transaction', $data);
    
    if (isset($result['data'])) {
        return new WP_REST_Response($result['data'], 200);
    }
    
    return new WP_REST_Response(array('message' => 'Gagal memproses transaksi', 'raw' => $result), 400);
}
