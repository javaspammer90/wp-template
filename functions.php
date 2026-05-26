<?php
/**
 * Husada Theme Functions
 * DigiVet Platform Theme — SaaS Manajemen Klinik Hewan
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
// CPT & TAXONOMY REGISTRATION
// ==========================================

function husada_register_post_types() {
    $cpts = array(
        'dvt_owner' => array('Owner', 'Owners'),
        'dvt_animal' => array('Animal', 'Animals'),
        'dvt_queue' => array('Queue', 'Queues'),
        'dvt_medical_record' => array('Medical Record', 'Medical Records'),
        'dvt_pharmacy_item' => array('Pharmacy Item', 'Pharmacy Items'),
        'dvt_transaction' => array('Transaction', 'Transactions'),
        'dvt_package' => array('Package', 'Packages'),
        'dvt_subscription' => array('Subscription', 'Subscriptions'),
        'dvt_payment' => array('Payment', 'Payments')
    );

    foreach ($cpts as $post_type => $labels) {
        register_post_type($post_type, array(
            'labels' => array(
                'name' => $labels[1],
                'singular_name' => $labels[0],
                'add_new_item' => 'Add New ' . $labels[0],
                'edit_item' => 'Edit ' . $labels[0],
                'all_items' => 'All ' . $labels[1],
            ),
            'public' => true,
            'has_archive' => false,
            'show_in_rest' => true,
            'supports' => array('title', 'editor', 'thumbnail', 'custom-fields'),
            'menu_icon' => 'dashicons-admin-plugins',
        ));
    }

    // Register Taxonomies for dvt_animal
    register_taxonomy('species', 'dvt_animal', array(
        'labels' => array(
            'name' => 'Species',
            'singular_name' => 'Species',
        ),
        'hierarchical' => true,
        'show_in_rest' => true,
    ));

    register_taxonomy('breed', 'dvt_animal', array(
        'labels' => array(
            'name' => 'Breeds',
            'singular_name' => 'Breed',
        ),
        'hierarchical' => true,
        'show_in_rest' => true,
    ));
}
add_action('init', 'husada_register_post_types');


// ==========================================
// MULTI-TENANT ISOLATION (CLINIC ID FILTERING)
// ==========================================

// Retrieve clinic ID for the current logged-in user
function husada_get_current_user_clinic_id() {
    $user_id = get_current_user_id();
    if (!$user_id) {
        return false;
    }
    // WordPress meta field: clinic_id
    $clinic_id = get_user_meta($user_id, 'clinic_id', true);
    return $clinic_id ? intval($clinic_id) : false;
}

// Filter CPT queries by clinic_id meta key for non-super-admins
function husada_filter_cpt_by_clinic_id($query) {
    if (is_admin() && !wp_doing_ajax()) {
        return;
    }
    
    // Only target our CPTs
    $target_cpts = array('dvt_owner', 'dvt_animal', 'dvt_queue', 'dvt_medical_record', 'dvt_pharmacy_item', 'dvt_transaction', 'dvt_subscription', 'dvt_payment');
    $query_post_type = $query->get('post_type');
    
    if (in_array($query_post_type, $target_cpts) || (is_array($query_post_type) && array_intersect($query_post_type, $target_cpts))) {
        // If current user is not WP super admin, restrict by clinic_id
        if (!current_user_can('administrator')) {
            $clinic_id = husada_get_current_user_clinic_id();
            if ($clinic_id) {
                $meta_query = $query->get('meta_query');
                if (!is_array($meta_query)) {
                    $meta_query = array();
                }
                $meta_query[] = array(
                    'key' => '_dvt_clinic_id',
                    'value' => $clinic_id,
                    'compare' => '='
                );
                $query->set('meta_query', $meta_query);
            } else {
                // User has no clinic ID assigned, return empty results
                $query->set('post__in', array(0));
            }
        }
    }
}
add_action('pre_get_posts', 'husada_filter_cpt_by_clinic_id');

// Automatically inject clinic_id when saving CPTs
function husada_save_cpt_clinic_id($post_id, $post, $update) {
    // Only target our CPTs
    $target_cpts = array('dvt_owner', 'dvt_animal', 'dvt_queue', 'dvt_medical_record', 'dvt_pharmacy_item', 'dvt_transaction', 'dvt_subscription', 'dvt_payment');
    
    if (!in_array($post->post_type, $target_cpts)) {
        return;
    }
    
    if (defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) {
        return;
    }
    
    $clinic_id = husada_get_current_user_clinic_id();
    if ($clinic_id && !get_post_meta($post_id, '_dvt_clinic_id', true)) {
        update_post_meta($post_id, '_dvt_clinic_id', $clinic_id);
    }
}
add_action('save_post', 'husada_save_cpt_clinic_id', 10, 3);


// ==========================================
// CUSTOM REST ENDPOINTS (husada/v1)
// ==========================================

function husada_register_custom_rest_routes() {
    // Clinic Me & Settings
    register_rest_route('husada/v1', '/clinic/me', array(
        'methods' => 'GET',
        'callback' => 'husada_api_clinic_me',
        'permission_callback' => 'is_user_logged_in'
    ));

    register_rest_route('husada/v1', '/clinic/settings', array(
        'methods' => array('GET', 'PUT'),
        'callback' => 'husada_api_clinic_settings',
        'permission_callback' => 'is_user_logged_in'
    ));

    // Queue Today
    register_rest_route('husada/v1', '/queue/today', array(
        'methods' => array('GET', 'POST'),
        'callback' => 'husada_api_queue_today',
        'permission_callback' => 'is_user_logged_in'
    ));

    register_rest_route('husada/v1', '/queue/(?P<id>\d+)/status', array(
        'methods' => 'PATCH',
        'callback' => 'husada_api_queue_update_status',
        'permission_callback' => 'is_user_logged_in'
    ));

    // Animal Medical History
    register_rest_route('husada/v1', '/animal/(?P<id>\d+)/history', array(
        'methods' => 'GET',
        'callback' => 'husada_api_animal_history',
        'permission_callback' => 'is_user_logged_in'
    ));

    // Pharmacy Low Stock
    register_rest_route('husada/v1', '/pharmacy/low-stock', array(
        'methods' => 'GET',
        'callback' => 'husada_api_pharmacy_low_stock',
        'permission_callback' => 'is_user_logged_in'
    ));

    // Dashboard Stats
    register_rest_route('husada/v1', '/dashboard/stats', array(
        'methods' => 'GET',
        'callback' => 'husada_api_dashboard_stats',
        'permission_callback' => 'is_user_logged_in'
    ));

    // Public Packages
    register_rest_route('husada/v1', '/packages', array(
        'methods' => 'GET',
        'callback' => 'husada_api_packages',
        'permission_callback' => '__return_true'
    ));

    // Submit Payment
    register_rest_route('husada/v1', '/payment/submit', array(
        'methods' => 'POST',
        'callback' => 'husada_api_payment_submit',
        'permission_callback' => 'is_user_logged_in'
    ));

    // Subscription Status
    register_rest_route('husada/v1', '/subscription/status', array(
        'methods' => 'GET',
        'callback' => 'husada_api_subscription_status',
        'permission_callback' => 'is_user_logged_in'
    ));
}
add_action('rest_api_init', 'husada_register_custom_rest_routes');

// Callback: GET /clinic/me
function husada_api_clinic_me() {
    $clinic_id = husada_get_current_user_clinic_id();
    if (!$clinic_id) {
        return new WP_Error('no_clinic', 'User not assigned to any clinic', array('status' => 404));
    }
    
    $clinic_name = get_option("dvt_setting_{$clinic_id}_clinic_name", "Klinik Hewan");
    $user = wp_get_current_user();
    
    return array(
        'clinic_id' => $clinic_id,
        'clinic_name' => $clinic_name,
        'user' => array(
            'ID' => $user->ID,
            'display_name' => $user->display_name,
            'user_email' => $user->user_email,
            'roles' => $user->roles
        )
    );
}

// Callback: GET/PUT /clinic/settings
function husada_api_clinic_settings($request) {
    $clinic_id = husada_get_current_user_clinic_id();
    if (!$clinic_id) {
        return new WP_Error('no_clinic', 'User not assigned to any clinic', array('status' => 404));
    }

    if ($request->get_method() === 'PUT') {
        if (!current_user_can('manage_options') && !current_user_can('manage_clinic')) {
            return new WP_Error('forbidden', 'Only Clinic Admin can modify settings', array('status' => 403));
        }

        $params = $request->get_json_params();
        if (isset($params['clinic_name'])) {
            update_option("dvt_setting_{$clinic_id}_clinic_name", sanitize_text_field($params['clinic_name']));
        }
        if (isset($params['clinic_address'])) {
            update_option("dvt_setting_{$clinic_id}_clinic_address", sanitize_textarea_field($params['clinic_address']));
        }
        if (isset($params['clinic_phone'])) {
            update_option("dvt_setting_{$clinic_id}_clinic_phone", sanitize_text_field($params['clinic_phone']));
        }
        if (isset($params['clinic_email'])) {
            update_option("dvt_setting_{$clinic_id}_clinic_email", sanitize_email($params['clinic_email']));
        }
        if (isset($params['operating_hours'])) {
            update_option("dvt_setting_{$clinic_id}_operating_hours", json_encode($params['operating_hours']));
        }
    }

    return array(
        'clinic_name' => get_option("dvt_setting_{$clinic_id}_clinic_name", ""),
        'clinic_address' => get_option("dvt_setting_{$clinic_id}_clinic_address", ""),
        'clinic_phone' => get_option("dvt_setting_{$clinic_id}_clinic_phone", ""),
        'clinic_email' => get_option("dvt_setting_{$clinic_id}_clinic_email", ""),
        'operating_hours' => json_decode(get_option("dvt_setting_{$clinic_id}_operating_hours", "{}"), true),
    );
}

// Callback: GET/POST /queue/today
function husada_api_queue_today($request) {
    $clinic_id = husada_get_current_user_clinic_id();
    if (!$clinic_id) {
        return new WP_Error('no_clinic', 'User not assigned to any clinic', array('status' => 404));
    }

    if ($request->get_method() === 'POST') {
        $params = $request->get_json_params();
        
        $animal_id = isset($params['animal_id']) ? intval($params['animal_id']) : 0;
        $service_type = isset($params['service_type']) ? sanitize_text_field($params['service_type']) : 'General Checkup';
        $notes = isset($params['notes']) ? sanitize_textarea_field($params['notes']) : '';
        $vet_id = isset($params['veterinarian_id']) ? intval($params['veterinarian_id']) : 0;
        
        if (!$animal_id) {
            return new WP_Error('invalid_param', 'Animal ID is required', array('status' => 400));
        }

        // Count today's queues for queue_number
        $today_queues = new WP_Query(array(
            'post_type' => 'dvt_queue',
            'posts_per_page' => -1,
            'meta_query' => array(
                array('key' => '_dvt_clinic_id', 'value' => $clinic_id, 'compare' => '='),
                array('key' => '_dvt_queue_date', 'value' => date('Y-m-d'), 'compare' => '=')
            )
        ));
        $queue_number = $today_queues->found_posts + 1;
        $queue_code = 'Q-' . date('Ymd') . '-' . str_pad($queue_number, 3, '0', STR_PAD_LEFT);

        $post_id = wp_insert_post(array(
            'post_title' => $queue_code,
            'post_type' => 'dvt_queue',
            'post_status' => 'publish'
        ));

        if (is_wp_error($post_id)) {
            return $post_id;
        }

        update_post_meta($post_id, '_dvt_clinic_id', $clinic_id);
        update_post_meta($post_id, '_dvt_animal_id', $animal_id);
        update_post_meta($post_id, '_dvt_status', 'waiting');
        update_post_meta($post_id, '_dvt_queue_date', date('Y-m-d'));
        update_post_meta($post_id, '_dvt_queue_number', $queue_number);
        update_post_meta($post_id, '_dvt_veterinarian_id', $vet_id);
        update_post_meta($post_id, '_dvt_service_type', $service_type);
        update_post_meta($post_id, '_dvt_notes', $notes);
        
        // Denormalize owner
        $owner_id = get_post_meta($animal_id, '_dvt_owner_id', true);
        if ($owner_id) {
            update_post_meta($post_id, '_dvt_owner_id', $owner_id);
        }

        return array('success' => true, 'id' => $post_id, 'queue_code' => $queue_code);
    }

    // GET lists today's queue
    $args = array(
        'post_type' => 'dvt_queue',
        'posts_per_page' => -1,
        'meta_query' => array(
            array('key' => '_dvt_clinic_id', 'value' => $clinic_id, 'compare' => '='),
            array('key' => '_dvt_queue_date', 'value' => date('Y-m-d'), 'compare' => '=')
        )
    );

    $queues = new WP_Query($args);
    $results = array();

    if ($queues->have_posts()) {
        while ($queues->have_posts()) {
            $queues->the_post();
            $id = get_the_ID();
            $animal_id = get_post_meta($id, '_dvt_animal_id', true);
            $owner_id = get_post_meta($id, '_dvt_owner_id', true);
            
            $animal_name = $animal_id ? get_the_title($animal_id) : 'Unknown';
            $owner_name = $owner_id ? get_the_title($owner_id) : 'Unknown';

            $results[] = array(
                'id' => $id,
                'queue_code' => get_the_title(),
                'animal_id' => $animal_id,
                'animal_name' => $animal_name,
                'owner_id' => $owner_id,
                'owner_name' => $owner_name,
                'status' => get_post_meta($id, '_dvt_status', true),
                'queue_number' => get_post_meta($id, '_dvt_queue_number', true),
                'service_type' => get_post_meta($id, '_dvt_service_type', true),
                'notes' => get_post_meta($id, '_dvt_notes', true),
                'veterinarian_id' => get_post_meta($id, '_dvt_veterinarian_id', true),
            );
        }
        wp_reset_postdata();
    }

    return $results;
}

// Callback: PATCH /queue/{id}/status
function husada_api_queue_update_status($request) {
    $id = intval($request['id']);
    $params = $request->get_json_params();
    $status = isset($params['status']) ? sanitize_text_field($params['status']) : '';
    
    $allowed_statuses = array('waiting', 'in_progress', 'done', 'cancelled');
    if (!in_array($status, $allowed_statuses)) {
        return new WP_Error('invalid_param', 'Invalid status', array('status' => 400));
    }

    update_post_meta($id, '_dvt_status', $status);
    return array('success' => true);
}

// Callback: GET /animal/{id}/history
function husada_api_animal_history($request) {
    $animal_id = intval($request['id']);
    $clinic_id = husada_get_current_user_clinic_id();

    $args = array(
        'post_type' => 'dvt_medical_record',
        'posts_per_page' => -1,
        'meta_query' => array(
            array('key' => '_dvt_animal_id', 'value' => $animal_id, 'compare' => '='),
            array('key' => '_dvt_clinic_id', 'value' => $clinic_id, 'compare' => '=')
        )
    );

    $records = new WP_Query($args);
    $history = array();

    if ($records->have_posts()) {
        while ($records->have_posts()) {
            $records->the_post();
            $id = get_the_ID();
            $history[] = array(
                'id' => $id,
                'title' => get_the_title(),
                'content' => get_the_content(),
                'record_date' => get_post_meta($id, '_dvt_record_date', true),
                'diagnosis' => get_post_meta($id, '_dvt_diagnosis', true),
                'treatment' => get_post_meta($id, '_dvt_treatment', true),
                'weight' => get_post_meta($id, '_dvt_weight', true),
                'temperature' => get_post_meta($id, '_dvt_temperature', true),
                'next_visit' => get_post_meta($id, '_dvt_next_visit', true),
                'prescriptions' => json_decode(get_post_meta($id, '_dvt_prescriptions', true), true),
            );
        }
        wp_reset_postdata();
    }

    return $history;
}

// Callback: GET /pharmacy/low-stock
function husada_api_pharmacy_low_stock() {
    $clinic_id = husada_get_current_user_clinic_id();
    if (!$clinic_id) {
        return array();
    }

    $args = array(
        'post_type' => 'dvt_pharmacy_item',
        'posts_per_page' => -1,
        'meta_query' => array(
            array('key' => '_dvt_clinic_id', 'value' => $clinic_id, 'compare' => '=')
        )
    );

    $items = new WP_Query($args);
    $low_stock = array();

    if ($items->have_posts()) {
        while ($items->have_posts()) {
            $items->the_post();
            $id = get_the_ID();
            $stock = intval(get_post_meta($id, '_dvt_stock', true));
            $min_stock = intval(get_post_meta($id, '_dvt_stock_min', true));

            if ($stock <= $min_stock) {
                $low_stock[] = array(
                    'id' => $id,
                    'name' => get_the_title(),
                    'sku' => get_post_meta($id, '_dvt_sku', true),
                    'stock' => $stock,
                    'min_stock' => $min_stock,
                );
            }
        }
        wp_reset_postdata();
    }

    return $low_stock;
}

// Callback: GET /dashboard/stats
function husada_api_dashboard_stats() {
    $clinic_id = husada_get_current_user_clinic_id();
    if (!$clinic_id) {
        return array();
    }

    // Today's total patients
    $today_patients = new WP_Query(array(
        'post_type' => 'dvt_queue',
        'posts_per_page' => -1,
        'meta_query' => array(
            array('key' => '_dvt_clinic_id', 'value' => $clinic_id, 'compare' => '='),
            array('key' => '_dvt_queue_date', 'value' => date('Y-m-d'), 'compare' => '=')
        )
    ));

    // Active/waiting antrian
    $waiting_count = new WP_Query(array(
        'post_type' => 'dvt_queue',
        'posts_per_page' => -1,
        'meta_query' => array(
            array('key' => '_dvt_clinic_id', 'value' => $clinic_id, 'compare' => '='),
            array('key' => '_dvt_queue_date', 'value' => date('Y-m-d'), 'compare' => '='),
            array('key' => '_dvt_status', 'value' => 'waiting', 'compare' => '=')
        )
    ));

    // Total Animals registered
    $total_animals = new WP_Query(array(
        'post_type' => 'dvt_animal',
        'posts_per_page' => -1,
        'meta_query' => array(
            array('key' => '_dvt_clinic_id', 'value' => $clinic_id, 'compare' => '=')
        )
    ));

    // Today's Revenue (Transactions)
    $today_trans = new WP_Query(array(
        'post_type' => 'dvt_transaction',
        'posts_per_page' => -1,
        'meta_query' => array(
            array('key' => '_dvt_clinic_id', 'value' => $clinic_id, 'compare' => '='),
            array('key' => '_dvt_transaction_date', 'value' => date('Y-m-d'), 'compare' => '=')
        )
    ));

    $revenue = 0;
    if ($today_trans->have_posts()) {
        while ($today_trans->have_posts()) {
            $today_trans->the_post();
            $revenue += floatval(get_post_meta(get_the_ID(), '_dvt_total', true));
        }
        wp_reset_postdata();
    }

    return array(
        'today_patients' => $today_patients->found_posts,
        'waiting_count' => $waiting_count->found_posts,
        'total_animals' => $total_animals->found_posts,
        'today_revenue' => $revenue
    );
}

// Callback: GET /packages
function husada_api_packages() {
    $args = array(
        'post_type' => 'dvt_package',
        'posts_per_page' => -1
    );

    $packages = new WP_Query($args);
    $results = array();

    if ($packages->have_posts()) {
        while ($packages->have_posts()) {
            $packages->the_post();
            $id = get_the_ID();
            $results[] = array(
                'id' => $id,
                'name' => get_the_title(),
                'duration' => get_post_meta($id, '_dvt_duration', true),
                'price' => floatval(get_post_meta($id, '_dvt_price', true)),
                'max_animals' => intval(get_post_meta($id, '_dvt_max_animals', true)),
                'max_users' => intval(get_post_meta($id, '_dvt_max_users', true)),
                'features' => json_decode(get_post_meta($id, '_dvt_features', true), true)
            );
        }
        wp_reset_postdata();
    }

    return $results;
}

// Callback: POST /payment/submit
function husada_api_payment_submit($request) {
    $clinic_id = husada_get_current_user_clinic_id();
    if (!$clinic_id) {
        return new WP_Error('no_clinic', 'User not assigned to any clinic', array('status' => 404));
    }

    $params = $request->get_json_params();
    $package_id = isset($params['package_id']) ? intval($params['package_id']) : 0;
    $amount = isset($params['amount']) ? floatval($params['amount']) : 0.0;
    $bank_from = isset($params['bank_from']) ? sanitize_text_field($params['bank_from']) : '';
    $bank_to = isset($params['bank_to']) ? sanitize_text_field($params['bank_to']) : '';
    $proof_id = isset($params['proof_id']) ? intval($params['proof_id']) : 0;

    if (!$package_id || $amount <= 0) {
        return new WP_Error('invalid_param', 'Package and Amount are required', array('status' => 400));
    }

    $post_id = wp_insert_post(array(
        'post_title' => "Pembayaran - Clinic {$clinic_id} - Paket {$package_id}",
        'post_type' => 'dvt_payment',
        'post_status' => 'publish'
    ));

    if (is_wp_error($post_id)) {
        return $post_id;
    }

    update_post_meta($post_id, '_dvt_clinic_id', $clinic_id);
    update_post_meta($post_id, '_dvt_package_id', $package_id);
    update_post_meta($post_id, '_dvt_amount', $amount);
    update_post_meta($post_id, '_dvt_bank_from', $bank_from);
    update_post_meta($post_id, '_dvt_bank_to', $bank_to);
    update_post_meta($post_id, '_dvt_transfer_date', date('Y-m-d H:i:s'));
    update_post_meta($post_id, '_dvt_proof_id', $proof_id);
    update_post_meta($post_id, '_dvt_status', 'pending');

    // Create / update subscription to pending_payment
    $sub_query = new WP_Query(array(
        'post_type' => 'dvt_subscription',
        'meta_query' => array(
            array('key' => '_dvt_clinic_id', 'value' => $clinic_id, 'compare' => '=')
        )
    ));

    if ($sub_query->have_posts()) {
        $sub_id = $sub_query->posts[0]->ID;
        update_post_meta($sub_id, '_dvt_package_id', $package_id);
        update_post_meta($sub_id, '_dvt_status', 'pending_payment');
        update_post_meta($sub_id, '_dvt_payment_proof', $proof_id);
    } else {
        $sub_id = wp_insert_post(array(
            'post_title' => "Sub {$clinic_id}",
            'post_type' => 'dvt_subscription',
            'post_status' => 'publish'
        ));
        update_post_meta($sub_id, '_dvt_clinic_id', $clinic_id);
        update_post_meta($sub_id, '_dvt_package_id', $package_id);
        update_post_meta($sub_id, '_dvt_status', 'pending_payment');
        update_post_meta($sub_id, '_dvt_payment_proof', $proof_id);
    }

    return array('success' => true, 'payment_id' => $post_id);
}

// Callback: GET /subscription/status
function husada_api_subscription_status() {
    $clinic_id = husada_get_current_user_clinic_id();
    if (!$clinic_id) {
        return array('status' => 'no_clinic');
    }

    $sub_query = new WP_Query(array(
        'post_type' => 'dvt_subscription',
        'meta_query' => array(
            array('key' => '_dvt_clinic_id', 'value' => $clinic_id, 'compare' => '=')
        )
    ));

    if (!$sub_query->have_posts()) {
        return array('status' => 'none');
    }

    $sub_id = $sub_query->posts[0]->ID;
    return array(
        'status' => get_post_meta($sub_id, '_dvt_status', true),
        'package_id' => get_post_meta($sub_id, '_dvt_package_id', true),
        'start_date' => get_post_meta($sub_id, '_dvt_start_date', true),
        'end_date' => get_post_meta($sub_id, '_dvt_end_date', true),
    );
}

// ==========================================
// ACTIVITY LOG CUSTOM TABLE DDL
// ==========================================
function husada_create_activity_log_table() {
    global $wpdb;
    $table_name = $wpdb->prefix . 'dvt_activity_log';
    $charset_collate = $wpdb->get_charset_collate();

    $sql = "CREATE TABLE $table_name (
        id BIGINT AUTO_INCREMENT PRIMARY KEY,
        clinic_id BIGINT NOT NULL,
        user_id BIGINT NOT NULL,
        action VARCHAR(100) NOT NULL,
        module VARCHAR(50) NOT NULL,
        object_id BIGINT,
        description TEXT,
        metadata JSON,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        INDEX (clinic_id, created_at)
    ) $charset_collate;";

    require_once(ABSPATH . 'wp-admin/includes/upgrade.php');
    dbDelta($sql);
}
add_action('after_switch_theme', 'husada_create_activity_log_table');
