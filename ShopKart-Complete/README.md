# ShopKart-Complete (Final 50/50 Real Images Package)

## Tech Stack
- **Frontend:** HTML5, CSS3 (Light/Dark theme + responsive hero & product sliders), Vanilla JavaScript (50 products, 10 per category, clean category labels)
- **Backend:** PHP 8+ (MySQLi prepared statements, `password_hash` / `password_verify`, PHP sessions)
- **Database:** MySQL / MariaDB (`shopkart_db`: `users`, `products`, `orders`, `messages`)

## Setup in XAMPP (`F:\xampp\htdocs\ShopKart-Complete`)
1. Extract `ShopKart-Complete-Final-v3.zip` so the **`ShopKart-Complete`** folder sits directly inside **`F:\xampp\htdocs\ShopKart-Complete`** (avoid double-nesting folders).
2. Start **Apache** and **MySQL** in XAMPP Control Panel.
3. Import `shopkart_schema.sql` in `phpMyAdmin` (`http://localhost/phpmyadmin/`) if `shopkart_db` is not already present.
4. Open **`http://localhost/ShopKart-Complete/index.html`** in Chrome (always use `http://localhost/...`, never `file:///`) and press **`Ctrl + F5`** to clear cached images.

## Product Images Included (50/50 Real Photos)
- **39 full-resolution studio photos (`600x600` & original uploads):** `product-01`–`product-30`, `product-32`, `product-33`, `product-35`, `product-36`, `product-42`, `product-47`–`product-50`.
- **11 real photos cleanly cropped from the 50-product collection sheet (`480x480`):** `product-31`, `product-34`, `product-37`–`product-41`, `product-43`–`product-46`.
- **Fallback image:** `images/image-fallback.svg`.
